# Reads spoken.json (a list of {file, text}) and writes one WAV per line with a voice built into Windows.
param([string]$Work, [string]$Voice = 'Microsoft Zira')
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
[void][Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media, ContentType = WindowsRuntime]
[void][Windows.Storage.Streams.DataReader, Windows.Storage.Streams, ContentType = WindowsRuntime]
$asTask = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
function Wait-Op($op, $type) { $t = $asTask.MakeGenericMethod($type).Invoke($null, @($op)); $t.Wait(); $t.Result }
$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$v = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.DisplayName -eq $Voice } | Select-Object -First 1
if ($v) { $synth.Voice = $v }
$synth.Options.SpeakingRate = 0.94
$items = Get-Content -Raw -Encoding UTF8 (Join-Path $Work 'spoken.json') | ConvertFrom-Json
foreach ($it in $items) {
  $s = Wait-Op ($synth.SynthesizeTextToStreamAsync($it.text)) ([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
  $r = New-Object Windows.Storage.Streams.DataReader($s.GetInputStreamAt(0))
  [void](Wait-Op ($r.LoadAsync([uint32]$s.Size)) ([uint32]))
  $b = New-Object byte[] ([int]$s.Size)
  $r.ReadBytes($b)
  [IO.File]::WriteAllBytes((Join-Path $Work $it.file), $b)
}
"$($items.Count) lines, voice $($synth.Voice.DisplayName)"
