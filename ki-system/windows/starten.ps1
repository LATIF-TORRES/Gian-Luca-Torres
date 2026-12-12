# Startet A und T. Vorher wird kurz geprueft, ob es eine neuere Version gibt.
# Wenn ja: herunterladen, Dateien ersetzen, dann starten. Die Daten der Nutzer
# (Gespraeche, Gedaechtnis, Geldbuch) liegen im Browser und bleiben erhalten.
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$ordner = Split-Path -Parent $MyInvocation.MyCommand.Path
$protokoll = Join-Path (Split-Path -Parent $ordner) 'update.log'
function Notiz($text) {
  try { Add-Content -Path $protokoll -Value ((Get-Date -Format 's') + ' ' + $text) } catch {}
}

try {
  # GitHub verlangt TLS 1.2 (aeltere Windows-PowerShell nutzt sonst TLS 1.0).
  [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
  $lokal = (Get-Content -Raw -Path (Join-Path $ordner 'version.json') | ConvertFrom-Json)
  $online = Invoke-RestMethod -Uri ($lokal.pruefen + '?t=' + [DateTime]::Now.Ticks) -TimeoutSec 4
  if ([version]$online.version -gt [version]$lokal.version) {
    Notiz ('Update ' + $lokal.version + ' -> ' + $online.version)
    $zip = Join-Path $env:TEMP 'A-und-T-update.zip'
    $tmp = Join-Path $env:TEMP 'A-und-T-update'
    Invoke-WebRequest -Uri $online.download -OutFile $zip -UseBasicParsing -TimeoutSec 120
    if (Test-Path $tmp) { Remove-Item -Path $tmp -Recurse -Force }
    Expand-Archive -Path $zip -DestinationPath $tmp -Force
    $neu = Join-Path $tmp 'A-und-T\app'
    if (-not (Test-Path (Join-Path $neu 'index.html'))) { throw 'Update-Paket unvollstaendig' }
    & robocopy.exe $neu $ordner /E /R:1 /W:1 /NFL /NDL /NJH /NJS /NP | Out-Null
    if ($LASTEXITCODE -ge 8) { throw ('Kopieren fehlgeschlagen, robocopy ' + $LASTEXITCODE) }
    Remove-Item -Path $zip, $tmp -Recurse -Force -ErrorAction SilentlyContinue
    Notiz 'Update fertig'
  }
} catch {
  # Ohne Internet oder bei Problemen einfach die vorhandene Version starten.
  Notiz ('Kein Update: ' + $_.Exception.Message)
}

# Gibt es auf diesem PC das KI-Gehirn (Claude ueber das Abo, Kurse, Freischaltung), wird es mitgestartet, falls es nicht laeuft.
$kiGehirn = Join-Path $env:USERPROFILE 'KI-Gehirn\server.ps1'
if (Test-Path $kiGehirn) {
  $laeuft = $false
  try { Invoke-RestMethod -Uri 'http://localhost:8765/abo/ping' -TimeoutSec 2 | Out-Null; $laeuft = $true } catch {}
  if (-not $laeuft) {
    Notiz 'KI-Gehirn wird mitgestartet'
    Start-Process -FilePath 'powershell.exe' -ArgumentList @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', ('"' + $kiGehirn + '"'), '-NoOpen') -WindowStyle Minimized
    for ($i = 0; $i -lt 20; $i++) {
      Start-Sleep -Milliseconds 500
      try { Invoke-RestMethod -Uri 'http://localhost:8765/abo/ping' -TimeoutSec 2 | Out-Null; break } catch {}
    }
  }
}

# Autopilot: Auf dem PC mit KI-Gehirn oeffnet eine geplante Aufgabe A und T an Boersentagen im Hintergrund,
# damit die KI auch handelt, wenn A und T geschlossen ist (Morgenpruefung, Handel 15:30 bis 22:00, Abendpruefung).
# Ob gehandelt wird, entscheidet der Schalter in A und T. Ist er aus, schliesst sich das Fenster sofort.
if (Test-Path $kiGehirn) {
  try {
    $pilot = Join-Path $ordner 'autopilot.ps1'
    $name = 'A und T Autopilot'
    $vorhanden = Get-ScheduledTask -TaskName $name -ErrorAction SilentlyContinue
    if ((Test-Path $pilot) -and (-not $vorhanden -or $vorhanden.Description -notlike '*v3*')) {
      $aktion = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument ('-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "' + $pilot + '"')
      $tage = @('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday')
      $ausloeser = @(@('07:30', '14:35', '15:35', '22:15') | ForEach-Object { New-ScheduledTaskTrigger -Weekly -DaysOfWeek $tage -At $_ })
      # Welt-Handel: Asien, Riad und Europa handeln, wenn New York schlaeft. Jede Stunde pruefen (Sonntag bis Freitag).
      $stuendlich = New-ScheduledTaskTrigger -Weekly -DaysOfWeek @('Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday') -At '00:05'
      $stuendlich.Repetition = (New-ScheduledTaskTrigger -Once -At '00:05' -RepetitionInterval (New-TimeSpan -Hours 1) -RepetitionDuration (New-TimeSpan -Hours 23 -Minutes 50)).Repetition
      $ausloeser += $stuendlich
      $einst = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable -WakeToRun -ExecutionTimeLimit (New-TimeSpan -Minutes 5) -MultipleInstances IgnoreNew
      Register-ScheduledTask -TaskName $name -Action $aktion -Trigger $ausloeser -Settings $einst -Description 'A und T handelt im Hintergrund, weltweit (Autopilot v3)' -Force | Out-Null
      Notiz 'Autopilot-Aufgabe eingerichtet'
    }
  } catch { Notiz ('Autopilot-Aufgabe nicht eingerichtet: ' + $_.Exception.Message) }
}

$app = Join-Path $ordner 'index.html'
$url = ([System.Uri]$app).AbsoluteUri
$edge = @(
  (Join-Path ${env:ProgramFiles(x86)} 'Microsoft\Edge\Application\msedge.exe'),
  (Join-Path $env:ProgramFiles 'Microsoft\Edge\Application\msedge.exe')
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if ($edge) { Start-Process -FilePath $edge -ArgumentList ('--app="' + $url + '"') } else { Start-Process -FilePath $app }

# Eigene App in der Taskleiste: A&T-Fenster und Verknuepfungen bekommen die A&T-Kennung mit Logo (statt Edge).
$symbol = Join-Path $ordner 'fenster-symbol.ps1'
if (Test-Path $symbol) {
  try { & powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File $symbol -Verknuepfungen | Out-Null } catch {}
  try { & powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File $symbol -Sekunden 25 | Out-Null } catch {}
}

