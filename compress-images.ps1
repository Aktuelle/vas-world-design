# Image Compression & WebP Conversion Script
# Compresses PNG images and converts to WebP format
# Maintains original PNGs as fallback

$sourceDir = "assets\images\portfolio images"
$outputDir = "assets\images\optimized"

# Create output directory if it doesn't exist
if (-not (Test-Path $outputDir)) {
    New-Item -ItemType Directory -Path $outputDir -Force | Out-Null
    Write-Host "Created directory: $outputDir" -ForegroundColor Green
}

# Get all PNG files
$images = Get-ChildItem -Path $sourceDir -Filter "*.png" -File
$totalBefore = 0
$totalAfter = 0

Write-Host "`nStarting image optimization..." -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`n"

foreach ($image in $images) {
    $inputPath = Join-Path $sourceDir $image.Name
    $baseName = [System.IO.Path]::GetFileNameWithoutExtension($image.Name)
    $webpPath = Join-Path $outputDir "$baseName.webp"
    $optimizedPngPath = Join-Path $outputDir "$baseName.png"
    
    $originalSize = $image.Length
    $totalBefore += $originalSize
    
    # Convert to WebP with compression (quality 80 for good balance)
    Write-Host "Processing: $($image.Name)" -ForegroundColor Yellow
    
    # Create WebP version
    $ffmpegArgs = @(
        "-i", $inputPath,
        "-c:v", "libwebp",
        "-quality", "80",
        "-preset", "6",
        $webpPath
    )
    
    & ffmpeg -hide_banner -loglevel error @ffmpegArgs
    
    # Also create optimized PNG fallback
    $ffmpegPngArgs = @(
        "-i", $inputPath,
        "-vf", "scale='min(1920\,iw)':min'(1080\,ih)':force_original_aspect_ratio=decrease",
        "-c:v", "png",
        "-pred", "mixed",
        "-strip", "all",
        $optimizedPngPath
    )
    
    & ffmpeg -hide_banner -loglevel error @ffmpegPngArgs
    
    if (Test-Path $webpPath) {
        $webpSize = (Get-Item $webpPath).Length
        $totalAfter += $webpSize
        
        # Create optimized PNG too
        $pngOptimized = if (Test-Path $optimizedPngPath) { (Get-Item $optimizedPngPath).Length } else { 0 }
        $totalAfter += $pngOptimized
        
        $reduction = [math]::Round((1 - ($webpSize / $originalSize)) * 100, 1)
        Write-Host "  ✓ WebP: $('{0:N0}' -f $originalSize) → $('{0:N0}' -f $webpSize) bytes (-$reduction%)" -ForegroundColor Green
        Write-Host "  ✓ PNG: $('{0:N0}' -f $pngOptimized) bytes (fallback)" -ForegroundColor Gray
    }
    Write-Host ""
}

Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
Write-Host "`nOptimization Complete!" -ForegroundColor Green
Write-Host "Before: $([math]::Round($totalBefore / 1MB, 2)) MB"
Write-Host "After:  $([math]::Round($totalAfter / 1MB, 2)) MB"
$totalReduction = [math]::Round((1 - ($totalAfter / $totalBefore)) * 100, 1)
Write-Host "Reduction: -$totalReduction%" -ForegroundColor Cyan
Write-Host "`nOptimized files saved to: $outputDir"
Write-Host "Next: Update HTML picture tags to use WebP with PNG fallback"
