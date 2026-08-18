$sourceDir = 'C:\Users\dell\.gemini\antigravity\scratch\realtooth-landing-page'
$zipPath1 = 'C:\Users\dell\.gemini\antigravity\scratch\realtooth-landing-page-deploy.zip'
$zipPath2 = 'C:\Users\dell\.gemini\antigravity\scratch\realtooth-landing-page\realtooth-landing-page-deploy.zip'

if (Test-Path $zipPath1) { Remove-Item $zipPath1 -Force }
if (Test-Path $zipPath2) { Remove-Item $zipPath2 -Force }

$files = Get-ChildItem -Path $sourceDir -File | Where-Object { 
    $_.Name -ne 'server.ps1' -and 
    $_.Name -ne 'make_zip.ps1' -and 
    $_.Name -notlike '*.zip' 
}

Compress-Archive -Path $files.FullName -DestinationPath $zipPath1 -Force
Copy-Item -Path $zipPath1 -Destination $zipPath2 -Force

Write-Host "Deployment package created successfully:"
Get-Item $zipPath1 | Select-Object Name, Length, LastWriteTime
