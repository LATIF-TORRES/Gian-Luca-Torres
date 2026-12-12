# A und T Autopilot: wird von der geplanten Aufgabe "A und T Autopilot" aufgerufen (Mo bis Fr).
# Ist A und T schon offen (normales Fenster oder Autopilot), passiert nichts: jenes Fenster handelt.
# Sonst: KI-Gehirn starten, A und T mit #autopilot oeffnen und das Fenster minimieren.
# Das Fenster schliesst sich selbst, wenn nichts mehr zu tun ist (nach Boersenschluss und Abendpruefung).
$ErrorActionPreference = 'SilentlyContinue'
$ordner = Split-Path -Parent $MyInvocation.MyCommand.Path
$protokoll = Join-Path (Split-Path -Parent $ordner) 'autopilot.log'
function Notiz($text) { try { Add-Content -Path $protokoll -Value ((Get-Date -Format 's') + ' ' + $text) } catch {} }

Add-Type -Namespace AundT -Name Fenster -MemberDefinition @'
[DllImport("user32.dll")] public static extern bool EnumWindows(EnumProc cb, System.IntPtr p);
[DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern int GetWindowText(System.IntPtr h, System.Text.StringBuilder s, int n);
[DllImport("user32.dll")] public static extern bool IsWindowVisible(System.IntPtr h);
[DllImport("user32.dll")] public static extern bool ShowWindow(System.IntPtr h, int cmd);
[DllImport("user32.dll")] public static extern bool PostMessage(System.IntPtr h, uint msg, System.IntPtr w, System.IntPtr l);
public delegate bool EnumProc(System.IntPtr h, System.IntPtr p);
public static System.Collections.Generic.List<System.IntPtr> Suchen(string teil) {
  var liste = new System.Collections.Generic.List<System.IntPtr>();
  EnumWindows(delegate (System.IntPtr h, System.IntPtr p) {
    if (!IsWindowVisible(h)) return true;
    var s = new System.Text.StringBuilder(512); GetWindowText(h, s, 512);
    if (s.ToString().Contains(teil)) liste.Add(h);
    return true;
  }, System.IntPtr.Zero);
  return liste;
}
'@

# Fertige Autopilot-Fenster, die offen geblieben sind, schliessen (0x10 = WM_CLOSE)
foreach ($h in [AundT.Fenster]::Suchen('A&T beendet')) { [AundT.Fenster]::PostMessage($h, 0x10, [System.IntPtr]::Zero, [System.IntPtr]::Zero) | Out-Null }

# Laeuft A und T schon? (Titel "A&T · Amanah & Tijara" oder "A&T Autopilot")
$offen = [AundT.Fenster]::Suchen('Amanah & Tijara').Count + [AundT.Fenster]::Suchen('A&T Autopilot').Count
if ($offen -gt 0) { exit 0 }

$kiGehirn = Join-Path $env:USERPROFILE 'KI-Gehirn\server.ps1'
if (Test-Path $kiGehirn) {
  $laeuft = $false
  try { Invoke-RestMethod -Uri 'http://localhost:8765/abo/ping' -TimeoutSec 2 | Out-Null; $laeuft = $true } catch {}
  if (-not $laeuft) {
    Notiz 'KI-Gehirn wird gestartet'
    Start-Process -FilePath 'powershell.exe' -ArgumentList @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', ('"' + $kiGehirn + '"'), '-NoOpen') -WindowStyle Minimized
    for ($i = 0; $i -lt 30; $i++) {
      Start-Sleep -Milliseconds 500
      try { Invoke-RestMethod -Uri 'http://localhost:8765/abo/ping' -TimeoutSec 2 | Out-Null; break } catch {}
    }
  }
}

$url = ([System.Uri](Join-Path $ordner 'index.html')).AbsoluteUri + '#autopilot'
$edge = @(
  (Join-Path ${env:ProgramFiles(x86)} 'Microsoft\Edge\Application\msedge.exe'),
  (Join-Path $env:ProgramFiles 'Microsoft\Edge\Application\msedge.exe')
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { Notiz 'Edge nicht gefunden'; exit 1 }
Notiz 'Autopilot-Fenster wird geoeffnet'
Start-Process -FilePath $edge -ArgumentList @(('--app="' + $url + '"'), '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows')

# Fenster minimieren, sobald es da ist (7 = minimiert, ohne den Fokus zu nehmen)
for ($i = 0; $i -lt 40; $i++) {
  Start-Sleep -Milliseconds 500
  $f = [AundT.Fenster]::Suchen('A&T Autopilot')
  if ($f.Count -gt 0) { foreach ($h in $f) { [AundT.Fenster]::ShowWindow($h, 7) | Out-Null }; break }
}

# Eigene App in der Taskleiste: A&T-Fenster und Verknuepfungen bekommen die A&T-Kennung mit Logo (statt Edge).
$symbol = Join-Path $ordner 'fenster-symbol.ps1'
if (Test-Path $symbol) {
  try { & powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File $symbol -Sekunden 25 | Out-Null } catch {}
}

