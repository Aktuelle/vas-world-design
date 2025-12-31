const imagemin = require('imagemin');
const imageminWebp = require('imagemin-webp');
const imageminPngquant = require('imagemin-pngquant');
const path = require('path');
const fs = require('fs');

const sourceDir = 'assets/images/portfolio images';
const outputDir = 'assets/images/optimized';

// Create output directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

console.log('\n' + '━'.repeat(56));
console.log('Starting Image Optimization...');
console.log('━'.repeat(56));

(async () => {
    try {
        // Convert to WebP
        console.log('\n📦 Converting to WebP format...\n');
        const webpFiles = await imagemin([`${sourceDir}/*.png`], {
            destination: outputDir,
            plugins: [
                imageminWebp.default({ quality: 80 })
            ]
        });

        // Optimize PNG
        console.log('\n🔧 Creating optimized PNG fallbacks...\n');
        const pngFiles = await imagemin([`${sourceDir}/*.png`], {
            destination: outputDir,
            plugins: [
                imageminPngquant.default({
                    quality: [0.6, 0.8]
                })
            ]
        });

        // Calculate sizes
        const sourceFiles = fs.readdirSync(sourceDir).filter(f => f.endsWith('.png'));
        let totalBefore = 0;
        let totalAfter = 0;

        sourceFiles.forEach(file => {
            const sourcePath = path.join(sourceDir, file);
            const basename = path.parse(file).name;
            const webpPath = path.join(outputDir, `${basename}.webp`);
            const pngPath = path.join(outputDir, `${basename}.png`);

            if (fs.existsSync(sourcePath)) {
                totalBefore += fs.statSync(sourcePath).size;
            }
            if (fs.existsSync(webpPath)) {
                totalAfter += fs.statSync(webpPath).size;
            }
            if (fs.existsSync(pngPath)) {
                totalAfter += fs.statSync(pngPath).size;
            }
        });

        console.log('\n' + '━'.repeat(56));
        console.log('✅ Optimization Complete!');
        console.log('━'.repeat(56));
        console.log(`Before: ${(totalBefore / (1024 * 1024)).toFixed(2)} MB`);
        console.log(`After:  ${(totalAfter / (1024 * 1024)).toFixed(2)} MB`);
        console.log(`Reduction: -${((1 - totalAfter / totalBefore) * 100).toFixed(1)}%`);
        console.log(`\n✓ ${webpFiles.length} WebP files created`);
        console.log(`✓ ${pngFiles.length} Optimized PNG files created`);
        console.log(`\nLocation: ${outputDir}/`);
        console.log('━'.repeat(56) + '\n');
    } catch (err) {
        console.error('Error during optimization:', err);
        process.exit(1);
    }
})();
