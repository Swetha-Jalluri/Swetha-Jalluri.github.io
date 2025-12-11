# PowerShell script to create .env file
# Run this script: .\create-env.ps1

Write-Host "Creating .env file..." -ForegroundColor Green
Write-Host ""
Write-Host "Please enter your Gemini API key (or press Enter to use placeholder):" -ForegroundColor Yellow
$apiKey = Read-Host

if ([string]::IsNullOrWhiteSpace($apiKey)) {
    $apiKey = "your_gemini_api_key_here"
    Write-Host "Using placeholder. Remember to update it with your actual API key!" -ForegroundColor Yellow
}

$envContent = "VITE_GEMINI_API_KEY=$apiKey"

Set-Content -Path .env -Value $envContent

Write-Host ""
Write-Host ".env file created successfully!" -ForegroundColor Green
Write-Host "Location: $PWD\.env" -ForegroundColor Cyan
Write-Host ""
Write-Host "To get your Gemini API key, visit: https://makersuite.google.com/app/apikey" -ForegroundColor Yellow

