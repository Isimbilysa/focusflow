# Clear Expo and Metro cache
Write-Host "Clearing Expo cache..." -ForegroundColor Yellow

# Remove .expo directory
if (Test-Path .expo) {
    Remove-Item -Recurse -Force .expo
    Write-Host "✓ Removed .expo directory" -ForegroundColor Green
}

# Remove node_modules cache
if (Test-Path node_modules\.cache) {
    Remove-Item -Recurse -Force node_modules\.cache
    Write-Host "✓ Removed node_modules cache" -ForegroundColor Green
}

# Remove Metro bundler cache
if (Test-Path $env:TEMP\metro-*) {
    Get-ChildItem -Path $env:TEMP -Filter "metro-*" | Remove-Item -Recurse -Force
    Write-Host "✓ Removed Metro bundler cache" -ForegroundColor Green
}

# Remove watchman cache (if exists)
if (Test-Path $env:TEMP\react-*) {
    Get-ChildItem -Path $env:TEMP -Filter "react-*" | Remove-Item -Recurse -Force
    Write-Host "✓ Removed React cache" -ForegroundColor Green
}

Write-Host "`nCache cleared! You can now run: npm start" -ForegroundColor Cyan

