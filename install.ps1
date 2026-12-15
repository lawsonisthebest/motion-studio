param([ValidateSet('Codex','OpenClaw','OpenCode','ClaudeCode')][string]$Agent='Codex',[string]$Destination,[switch]$Force)
$ErrorActionPreference='Stop'
if (-not $Destination) {
  $Destination = switch ($Agent) {
    'Codex' { Join-Path $HOME '.agents/skills' }
    'OpenClaw' { Join-Path $HOME '.openclaw/workspace/skills' }
    'OpenCode' { Join-Path $HOME '.config/opencode/skills' }
    'ClaudeCode' { Join-Path $HOME '.claude/skills' }
  }
}
$source = Join-Path $PSScriptRoot 'skills'
$folders = @(Get-ChildItem -Path $source -Directory)
foreach ($folder in $folders) {
  $target = Join-Path $Destination $folder.Name
  if ((Test-Path $target) -and (-not $Force)) { throw "Already exists: $target. Use -Force to merge/update, or choose another destination." }
}
New-Item -ItemType Directory -Path $Destination -Force | Out-Null
foreach ($folder in $folders) { Copy-Item -LiteralPath $folder.FullName -Destination $Destination -Recurse -Force:$Force }
Write-Host "Installed $($folders.Count) skills in $Destination. Restart your agent and request motion-studio."
