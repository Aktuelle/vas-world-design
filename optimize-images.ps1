#!/usr/bin/env pwsh
# Image Optimization Script for VAS World Design
# Requires: ImageMagick (magick/convert) or Node.js tools
# Usage: .\optimize-images.ps1

param(
    [string]$Method = "imagemagick",  # Options: imagemagick, nodejs
    [string]$CompressionLevel = "85",  # Quality level (1-100)
    [switch]$ConvertWebP,              # Convert to WebP format
    [switch]$DryRun                    # Preview changes without executing
)

Write-Host "=== VAS World Design Image Optimization ===" -ForegroundColor Cyan

# Define paths
$portfolioDir = ".\assets\images\portfolio images"
$assetsDir = ".\assets\images"
$optimizedDir = ".\assets\images\optimized"

# Semantic file name mapping
$fileMapping = @{
    "barber poster portfolio-1.png" = "portfolio-barber-shop.png"
    "cover album - game over -  portfolio-2.png" = "portfolio-album-cover.png"
    "HBD 1 - portfolio-3.png" = "portfolio-birthday-design-1.png"
    "HDB 2 - portfolio-4.png" = "portfolio-birthday-design-2.png"
    "makeup poster - portfolio-5.png" = "portfolio-makeup.png"
    "marketing poster - portfolio-6.png" = "portfolio-marketing.png"
}

# Phase 1: Rename files to semantic names
Write-Host "`n[Phase 1] Renaming files to semantic names..." -ForegroundColor Yellow

if ($DryRun) {
    Write-Host "DRY RUN: No files will be renamed" -ForegroundColor Gray
}

foreach ($oldName in $fileMapping.Keys) {
    $oldPath = Join-Path $portfolioDir $oldName
    $newPath = Join-Path $portfolioDir $fileMapping[$oldName]
    
    if (Test-Path $oldPath) {
        if ($DryRun) {
            Write-Host "  Would rename: '$oldName' → '$($fileMapping[$oldName])'" -ForegroundColor Gray
        } else {
            Rename-Item -Path $oldPath -NewName $fileMapping[$oldName] -ErrorAction SilentlyContinue
            Write-Host "  ✓ Renamed: '$oldName' → '$($fileMapping[$oldName])'" -ForegroundColor Green
        }
    }
}

# Phase 2: Compress images using ImageMagick
if ($Method -eq "imagemagick") {
    Write-Host "`n[Phase 2] Compressing images with ImageMagick..." -ForegroundColor Yellow
    
    # Check if magick command is available
    $magickExists = $null -ne (Get-Command magick -ErrorAction SilentlyContinue)
    
    if (-not $magickExists) {
        Write-Host "  ⚠ ImageMagick not found. Install with: choco install imagemagick" -ForegroundColor Red
        return
    }
    
    # Compress portfolio images
    $portfolioFiles = Get-ChildItem -Path $portfolioDir -Include "*.png", "*.jpg"
    
    foreach ($file in $portfolioFiles) {
        if ($DryRun) {
            Write-Host "  Would compress: $($file.Name)" -ForegroundColor Gray
        } else {
            Write-Host "  Compressing: $($file.Name)" -ForegroundColor Cyan
            
            if ($file.Extension -eq ".jpg" -or $file.Extension -eq ".jpeg") {
                magick convert "$($file.FullName)" -quality $CompressionLevel -strip "$($file.FullName)"
            } else {
                magick convert "$($file.FullName)" -quality $CompressionLevel -strip "$($file.FullName)"
            }
            
            if ($?) {
                Write-Host "  ✓ Compressed: $($file.Name)" -ForegroundColor Green
            } else {
                Write-Host "  ✗ Failed: $($file.Name)" -ForegroundColor Red
            }
        }
    }
    
    # Compress main assets
    Write-Host "`n  Compressing main assets..." -ForegroundColor Cyan
    $assetFiles = Get-ChildItem -Path $assetsDir -MaxDepth 1 -Include "*.png", "*.jpg" -ErrorAction SilentlyContinue
    
    foreach ($file in $assetFiles) {
        if ($DryRun) {
            Write-Host "    Would compress: $($file.Name)" -ForegroundColor Gray
        } else {
            Write-Host "    Compressing: $($file.Name)" -ForegroundColor Cyan
            magick convert "$($file.FullName)" -quality $CompressionLevel -strip "$($file.FullName)"
            Write-Host "    ✓ Compressed: $($file.Name)" -ForegroundColor Green
        }
    }
}

# Phase 3: Convert to WebP
if ($ConvertWebP) {
    Write-Host "`n[Phase 3] Converting to WebP format..." -ForegroundColor Yellow
    
    $magickExists = $null -ne (Get-Command magick -ErrorAction SilentlyContinue)
    
    if (-not $magickExists) {
        Write-Host "  ⚠ ImageMagick not found. Cannot convert to WebP." -ForegroundColor Red
        return
    }
    
    # Create optimized directory if it doesn't exist
    if (-not (Test-Path $optimizedDir)) {
        New-Item -ItemType Directory -Path $optimizedDir | Out-Null
        Write-Host "  ✓ Created optimized directory" -ForegroundColor Green
    }
    
    # Convert portfolio images
    $portfolioFiles = Get-ChildItem -Path $portfolioDir -Include "*.png", "*.jpg"
    
    foreach ($file in $portfolioFiles) {
        $webpName = [System.IO.Path]::GetFileNameWithoutExtension($file.Name) + ".webp"
        $webpPath = Join-Path $optimizedDir $webpName
        
        if ($DryRun) {
            Write-Host "  Would convert: $($file.Name) → $webpName" -ForegroundColor Gray
        } else {
            Write-Host "  Converting: $($file.Name) → $webpName" -ForegroundColor Cyan
            magick convert "$($file.FullName)" -quality 85 "$webpPath"
            
            if ($?) {
                Write-Host "  ✓ Converted: $webpName" -ForegroundColor Green
            } else {
                Write-Host "  ✗ Failed: $webpName" -ForegroundColor Red
            }
        }
    }
    
    # Convert main assets
    Write-Host "`n  Converting main assets..." -ForegroundColor Cyan
    $assetFiles = Get-ChildItem -Path $assetsDir -MaxDepth 1 -Include "*.png", "*.jpg"
    
    foreach ($file in $assetFiles) {
        $webpName = [System.IO.Path]::GetFileNameWithoutExtension($file.Name) + ".webp"
        $webpPath = Join-Path $assetsDir $webpName
        
        if ($DryRun) {
            Write-Host "    Would convert: $($file.Name) → $webpName" -ForegroundColor Gray
        } else {
            Write-Host "    Converting: $($file.Name) → $webpName" -ForegroundColor Cyan
            magick convert "$($file.FullName)" -quality 85 "$webpPath"
            Write-Host "    ✓ Converted: $webpName" -ForegroundColor Green
        }
    }
}

Write-Host "`n=== Optimization Complete ===" -ForegroundColor Cyan
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Review optimized images in $optimizedDir"
Write-Host "2. Update image references in assets/js/data.js"
Write-Host "3. Use <picture> tags for fallback support"
Write-Host "4. Run Lighthouse audit to verify improvements"
Write-Host ""
