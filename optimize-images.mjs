import imagemin from 'imagemin';
import imageminWebp from 'imagemin-webp';
import path from 'path';
import fs from 'fs';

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
        // Get file sizes before
        const sourceFiles = fs.readdirSync(sourceDir).filter(f => f.endsWith('.png'));
        let totalBefore = 0;
        const fileDetails = {};

        sourceFiles.forEach(file => {
            const sourcePath = path.join(sourceDir, file);
            const size = fs.statSync(sourcePath).size;
            totalBefore += size;
            fileDetails[file] = { original: size };
        });

        console.log(`\n📦 Converting ${sourceFiles.length} images to WebP (quality: 80)...\n`);
        
        // Convert to WebP
        const webpFiles = await imagemin([`${sourceDir}/*.png`], {
            destination: outputDir,
            plugins: [
                imageminWebp({ quality: 80 })
            ]
        });

        // Calculate results
        let totalAfter = 0;
        fs.readdirSync(outputDir).forEach(file => {
            if (file.endsWith('.webp')) {
                const size = fs.statSync(path.join(outputDir, file)).size;
                totalAfter += size;
                const basename = path.parse(file).name;
                if (fileDetails[basename + '.png']) {
                    fileDetails[basename + '.png'].webp = size;
                }
            }
        });

        // Display results
        console.log('\n' + '━'.repeat(56));
        console.log('✅ Optimization Complete!');
        console.log('━'.repeat(56));
        
        sourceFiles.forEach(file => {
            const details = fileDetails[file];
            const originalMB = (details.original / (1024 * 1024)).toFixed(2);
            if (details.webp) {
                const webpMB = (details.webp / (1024 * 1024)).toFixed(2);
                const reduction = ((1 - details.webp / details.original) * 100).toFixed(1);
                console.log(`  ${file.replace('.png', '')}`);
                console.log(`    Original: ${originalMB} MB → WebP: ${webpMB} MB (-${reduction}%)`);
            }
        });

        console.log('\n' + '━'.repeat(56));
        console.log(`Total Before: ${(totalBefore / (1024 * 1024)).toFixed(2)} MB`);
        console.log(`Total After:  ${(totalAfter / (1024 * 1024)).toFixed(2)} MB`);
        console.log(`Total Reduction: -${((1 - totalAfter / totalBefore) * 100).toFixed(1)}%`);
        console.log(`\n✓ Created ${webpFiles.length} WebP files`);
        console.log(`Location: ${outputDir}/`);
        console.log('━'.repeat(56) + '\n');
    } catch (err) {
        console.error('Error during optimization:', err.message);
        process.exit(1);
    }
})();
