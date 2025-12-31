#!/usr/bin/env node
// Image Optimization Script
import imagemin from 'imagemin';
import imageminPngquant from 'imagemin-pngquant';
import imageminMozjpeg from 'imagemin-mozjpeg';
import imageminWebp from 'imagemin-webp';
import path from 'path';

const portfolioDir = 'assets/images/portfolio images';
const assetsDir = 'assets/images';
const optimizedDir = 'assets/images/optimized';

async function optimizeImages() {
    console.log('=== Image Optimization Started ===\n');

    try {
        // Step 1: Compress PNGs
        console.log('[1/3] Compressing PNG files...');
        await imagemin([`${portfolioDir}/*.png`], {
            destination: portfolioDir,
            plugins: [
                imageminPngquant({
                    quality: [0.6, 0.8],
                    speed: 3
                })
            ]
        });
        console.log('✓ PNG compression complete\n');

        // Step 2: Compress JPGs
        console.log('[2/3] Compressing JPG files...');
        await imagemin([`${portfolioDir}/*.jpg`, `${assetsDir}/*.jpg`], {
            destination: portfolioDir,
            plugins: [
                imageminMozjpeg({ quality: 85 })
            ]
        });
        console.log('✓ JPG compression complete\n');

        // Step 3: Convert to WebP
        console.log('[3/3] Converting to WebP...');
        await imagemin([`${portfolioDir}/*.{png,jpg}`], {
            destination: optimizedDir,
            plugins: [
                imageminWebp({ quality: 85 })
            ]
        });
        console.log('✓ WebP conversion complete\n');

        console.log('=== Optimization Complete ===');
        console.log('Next steps:');
        console.log('1. Review optimized images in ' + optimizedDir);
        console.log('2. Update HTML to use <picture> tags for WebP fallback');
        console.log('3. Run Lighthouse audit');

    } catch (error) {
        console.error('Error during optimization:', error.message);
        process.exit(1);
    }
}

optimizeImages();
