# Macht A&T zu einer eigenen App in der Taskleiste: Die A&T-Fenster von Edge bekommen eine eigene
# App-Kennung mit dem A&T-Logo (statt unter dem Edge-Symbol zu landen), und die Verknuepfungen auf dem
# Desktop und im Startmenue bekommen dieselbe Kennung. So laesst sich A&T an die Taskleiste anheften.
# Aufruf: fenster-symbol.ps1 [-Sekunden 20]   wartet so lange auf ein A&T-Fenster
#         fenster-symbol.ps1 -Verknuepfungen   kennzeichnet nur die Verknuepfungen
#         fenster-symbol.ps1 -Lesen            zeigt die Kennung der offenen A&T-Fenster
param([int]$Sekunden = 20, [switch]$Lesen, [switch]$Verknuepfungen)
$ordner = Split-Path -Parent $MyInvocation.MyCommand.Path
$appId = 'AmanahTijara.AundT'
$ico = Join-Path $ordner 'a-und-t.ico'
$befehl = 'powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "' + (Join-Path $ordner 'starten.ps1') + '"'
if (-not ('AundTSymbol.Fenster' -as [type])) {
Add-Type -TypeDefinition @"
using System; using System.Text; using System.Runtime.InteropServices; using System.Collections.Generic;
namespace AundTSymbol {
[StructLayout(LayoutKind.Sequential, Pack=4)] public struct PROPERTYKEY { public Guid fmtid; public uint pid; }
[StructLayout(LayoutKind.Explicit, Size=24)] public struct PROPVARIANT { [FieldOffset(0)] public ushort vt; [FieldOffset(8)] public IntPtr p; }
[ComImport, Guid("886D8EEB-8CF2-4446-8D02-CDBA1DBDCF99"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
public interface IPropertyStore { [PreserveSig] int GetCount(out uint c); [PreserveSig] int GetAt(uint i, out PROPERTYKEY k); [PreserveSig] int GetValue(ref PROPERTYKEY k, out PROPVARIANT v); [PreserveSig] int SetValue(ref PROPERTYKEY k, ref PROPVARIANT v); [PreserveSig] int Commit(); }
public static class Fenster {
  delegate bool EnumProc(IntPtr h, IntPtr l);
  [DllImport("user32.dll")] static extern bool EnumWindows(EnumProc f, IntPtr l);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
  [DllImport("shell32.dll")] static extern int SHGetPropertyStoreForWindow(IntPtr h, ref Guid iid, [MarshalAs(UnmanagedType.Interface)] out IPropertyStore ps);
  [DllImport("shell32.dll", CharSet=CharSet.Unicode)] static extern int SHGetPropertyStoreFromParsingName(string pfad, IntPtr bc, int flags, ref Guid iid, [MarshalAs(UnmanagedType.Interface)] out IPropertyStore ps);
  [DllImport("ole32.dll")] static extern int PropVariantClear(ref PROPVARIANT v);
  static readonly Guid FMT = new Guid("9F4C2855-9F79-4B39-A8D0-E1D42DE1D5F3");
  public static List<IntPtr> Suchen() {
    var r = new List<IntPtr>();
    EnumWindows((h,l) => {
      if (!IsWindowVisible(h)) return true;
      var sb = new StringBuilder(300); GetWindowText(h, sb, 300); var t = sb.ToString();
      if (!t.StartsWith("A&T") || t.Contains("Edge")) return true; // normale Edge-Fenster (Tabs) nicht anfassen
      uint pid; GetWindowThreadProcessId(h, out pid);
      try { if (System.Diagnostics.Process.GetProcessById((int)pid).ProcessName.ToLower() != "msedge") return true; } catch { return true; }
      r.Add(h); return true; }, IntPtr.Zero);
    return r;
  }
  static IPropertyStore Store(IntPtr h) { Guid iid = new Guid("886D8EEB-8CF2-4446-8D02-CDBA1DBDCF99"); IPropertyStore ps; Marshal.ThrowExceptionForHR(SHGetPropertyStoreForWindow(h, ref iid, out ps)); return ps; }
  static void Setzen(IPropertyStore ps, uint pid, string wert) {
    var k = new PROPERTYKEY { fmtid = FMT, pid = pid };
    var v = new PROPVARIANT(); v.vt = 31; v.p = Marshal.StringToCoTaskMemUni(wert);
    Marshal.ThrowExceptionForHR(ps.SetValue(ref k, ref v)); PropVariantClear(ref v);
  }
  public static string Lesen(IntPtr h) {
    var ps = Store(h); var k = new PROPERTYKEY { fmtid = FMT, pid = 5 }; PROPVARIANT v; ps.GetValue(ref k, out v);
    string s = v.vt == 31 ? Marshal.PtrToStringUni(v.p) : "(leer)"; PropVariantClear(ref v); return s;
  }
  public static bool VerknuepfungKennzeichnen(string pfad, string appId) {
    Guid iid = new Guid("886D8EEB-8CF2-4446-8D02-CDBA1DBDCF99"); IPropertyStore ps;
    if (SHGetPropertyStoreFromParsingName(pfad, IntPtr.Zero, 2, ref iid, out ps) != 0) return false; // 2 = lesen und schreiben
    var k = new PROPERTYKEY { fmtid = FMT, pid = 5 }; PROPVARIANT alt; ps.GetValue(ref k, out alt);
    bool schon = alt.vt == 31 && Marshal.PtrToStringUni(alt.p) == appId; PropVariantClear(ref alt);
    if (schon) { Marshal.ReleaseComObject(ps); return false; }
    Setzen(ps, 5, appId); Marshal.ThrowExceptionForHR(ps.Commit()); Marshal.ReleaseComObject(ps); return true;
  }
  public static void Kennzeichnen(IntPtr h, string appId, string befehl, string name, string ico) {
    var ps = Store(h);
    // Reihenfolge wie von Windows empfohlen: zuerst die Neustart-Angaben, die App-Kennung zuletzt.
    Setzen(ps, 2, befehl);      // RelaunchCommand
    Setzen(ps, 4, name);        // RelaunchDisplayNameResource
    Setzen(ps, 3, ico + ",0");  // RelaunchIconResource
    Setzen(ps, 5, appId);       // ID
    ps.Commit();
  }
}}
"@
}
if ($Verknuepfungen) {
  $orte = @([Environment]::GetFolderPath('Desktop'), [Environment]::GetFolderPath('Programs'))
  foreach ($ort in $orte) {
    $pfad = Join-Path $ort 'A&T - Amanah & Tijara.lnk'
    if (Test-Path -LiteralPath $pfad) { try { if ([AundTSymbol.Fenster]::VerknuepfungKennzeichnen($pfad, $appId)) { 'Gekennzeichnet: ' + $pfad } } catch { 'Fehler: ' + $pfad + ' ' + $_.Exception.Message } }
  }
  return
}
$ende = (Get-Date).AddSeconds($Sekunden)
do {
  $gefunden = [AundTSymbol.Fenster]::Suchen()
  foreach ($h in $gefunden) {
    if ($Lesen) { [AundTSymbol.Fenster]::Lesen($h) }
    elseif ([AundTSymbol.Fenster]::Lesen($h) -ne $appId) { [AundTSymbol.Fenster]::Kennzeichnen($h, $appId, $befehl, 'A&T - Amanah & Tijara', $ico) }
  }
  if ($gefunden.Count -gt 0 -or $Lesen) { break }
  Start-Sleep -Milliseconds 400
} while ((Get-Date) -lt $ende)
