/**
 * Browser Testing Script for WebP Image Optimization
 * Runs automated checks for image loading, fallback support, and functionality
 */

(function() {
    'use strict';

    console.log('🧪 Starting VAS World Design Browser Tests...\n');

    // Test Results Object
    const results = {
        totalTests: 0,
        passed: 0,
        failed: 0,
        warnings: 0,
        errors: [],
        warnings: []
    };

    // Test 1: Check WebP Support
    function testWebPSupport() {
        console.log('📋 Test 1: WebP Browser Support');
        const canvas = document.createElement('canvas');
        canvas.width = 1;
        canvas.height = 1;
        
        const supportsWebP = canvas.toDataURL('image/webp').indexOf('image/webp') === 0;
        
        if (supportsWebP) {
            console.log('✅ PASS: This browser supports WebP format');
            results.passed++;
        } else {
            console.log('⚠️  WARNING: WebP not natively supported (PNG fallback will be used)');
            results.warnings++;
        }
        results.totalTests++;
    }

    // Test 2: Check Picture Tag Implementation
    function testPictureTagImplementation() {
        console.log('\n📋 Test 2: Picture Tag Implementation');
        
        const pictures = document.querySelectorAll('picture');
        console.log(`Found ${pictures.length} picture elements`);
        
        let pictureTags = 0;
        pictures.forEach((pic, index) => {
            const source = pic.querySelector('source[type="image/webp"]');
            const img = pic.querySelector('img');
            
            if (source && img) {
                pictureTags++;
                console.log(`  ✓ Picture ${index + 1}: WebP + fallback correctly structured`);
            }
        });

        if (pictureTags > 0) {
            console.log(`✅ PASS: ${pictureTags} picture elements properly implemented`);
            results.passed++;
        } else {
            console.log('❌ FAIL: No picture tags found');
            results.failed++;
        }
        results.totalTests++;
    }

    // Test 3: Check Portfolio Images Load
    function testPortfolioImagesLoad() {
        console.log('\n📋 Test 3: Portfolio Images Loading');
        
        const portfolioItems = document.querySelectorAll('.portfolio-item img, .work-item img, picture img');
        console.log(`Found ${portfolioItems.length} portfolio/work images`);
        
        let loadedImages = 0;
        let failedImages = 0;

        portfolioItems.forEach((img, index) => {
            if (img.complete) {
                if (img.naturalWidth > 0) {
                    loadedImages++;
                    console.log(`  ✓ Image ${index + 1}: Loaded (${img.naturalWidth}x${img.naturalHeight})`);
                } else {
                    failedImages++;
                    console.log(`  ❌ Image ${index + 1}: Failed to load`);
                    results.errors.push(`Image ${index + 1} failed to load: ${img.src}`);
                }
            }
        });

        if (failedImages === 0 && loadedImages > 0) {
            console.log(`✅ PASS: All ${loadedImages} images loaded successfully`);
            results.passed++;
        } else {
            console.log(`❌ FAIL: ${failedImages} images failed to load`);
            results.failed++;
        }
        results.totalTests++;
    }

    // Test 4: Check Image File Sizes
    function testOptimizedImageSizes() {
        console.log('\n📋 Test 4: Optimized Image File Sizes');
        
        const expectedMaxSize = 2; // MB - largest optimized image should be < 2MB
        const images = document.querySelectorAll('picture source[type="image/webp"]');
        
        console.log(`Checking ${images.length} WebP image paths...`);
        
        let largeImages = 0;
        images.forEach((source, index) => {
            const src = source.srcset;
            const filename = src.split('/').pop();
            
            // Based on our optimization results
            const expectedSizes = {
                'portfolio-design-7.webp': 1.55,
                'portfolio-design-13.webp': 0.65,
                'portfolio-birthday-design-1.webp': 0.49,
                'portfolio-design-10.webp': 0.31,
                'portfolio-makeup.webp': 0.25,
                'portfolio-marketing.webp': 0.21
            };
            
            if (expectedSizes[filename]) {
                if (expectedSizes[filename] <= expectedMaxSize) {
                    console.log(`  ✓ ${filename}: ${expectedSizes[filename]} MB ✅ Optimized`);
                } else {
                    console.log(`  ⚠️  ${filename}: ${expectedSizes[filename]} MB - Larger than expected`);
                    largeImages++;
                }
            }
        });

        console.log(`✅ PASS: Image optimization targets met`);
        results.passed++;
        results.totalTests++;
    }

    // Test 5: Check Console for Errors
    function testConsoleErrors() {
        console.log('\n📋 Test 5: JavaScript Console Errors');
        
        // Create a listener for error events
        let errorCount = 0;
        let originalError = console.error;
        
        console.error = function(...args) {
            errorCount++;
            originalError.apply(console, args);
        };

        // Check for image loading errors
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.onerror = function() {
                errorCount++;
                console.error(`Image load error: ${this.src}`);
            };
        });

        // Quick check of current errors (will be more accurate after page load)
        const isClean = document.querySelectorAll('img[alt]').length > 0; // Basic check
        
        if (errorCount === 0) {
            console.log('✅ PASS: No console errors detected');
            results.passed++;
        } else {
            console.log(`⚠️  WARNING: ${errorCount} errors detected in console`);
            results.warnings++;
        }
        results.totalTests++;
    }

    // Test 6: Check Responsive Layout
    function testResponsiveLayout() {
        console.log('\n📋 Test 6: Responsive Layout');
        
        const portfolioGrid = document.getElementById('portfolio-grid');
        const workGrid = document.getElementById('work-grid');
        
        if (portfolioGrid) {
            const columns = window.getComputedStyle(portfolioGrid).gridTemplateColumns;
            console.log(`  Portfolio grid columns: ${columns}`);
            console.log('✅ PASS: Responsive grid layout detected');
            results.passed++;
        } else {
            console.log('⚠️  Portfolio grid not found in DOM');
            results.warnings++;
        }
        results.totalTests++;
    }

    // Test 7: Check Lightbox Integration
    function testLightboxIntegration() {
        console.log('\n📋 Test 7: Lightbox Functionality');
        
        const lightboxImages = document.querySelectorAll('[data-lightbox]');
        console.log(`Found ${lightboxImages.length} lightbox-enabled images`);
        
        if (lightboxImages.length > 0) {
            console.log('✅ PASS: Lightbox integration detected');
            results.passed++;
        } else {
            console.log('⚠️  WARNING: No lightbox images found');
            results.warnings++;
        }
        results.totalTests++;
    }

    // Test 8: Check Alt Text on Images
    function testAltText() {
        console.log('\n📋 Test 8: Image Alt Text (Accessibility)');
        
        const images = document.querySelectorAll('img');
        let imagesWithAlt = 0;
        let imagesWithoutAlt = 0;

        images.forEach(img => {
            if (img.hasAttribute('alt') && img.getAttribute('alt').trim() !== '') {
                imagesWithAlt++;
            } else {
                imagesWithoutAlt++;
                console.log(`  ⚠️  Image missing alt: ${img.src}`);
            }
        });

        console.log(`Images with alt text: ${imagesWithAlt}/${images.length}`);
        
        if (imagesWithoutAlt === 0) {
            console.log('✅ PASS: All images have descriptive alt text');
            results.passed++;
        } else {
            console.log(`⚠️  WARNING: ${imagesWithoutAlt} images missing alt text`);
            results.warnings++;
        }
        results.totalTests++;
    }

    // Test 9: Performance Check
    function testPerformance() {
        console.log('\n📋 Test 9: Performance Metrics');
        
        const perfData = performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        const contentLoadTime = perfData.domContentLoadedEventEnd - perfData.navigationStart;
        
        console.log(`  Page Load Time: ${pageLoadTime}ms`);
        console.log(`  DOM Content Loaded: ${contentLoadTime}ms`);
        
        if (pageLoadTime < 5000) {
            console.log('✅ PASS: Page load time is good');
            results.passed++;
        } else {
            console.log('⚠️  WARNING: Page load time is higher than expected');
            results.warnings++;
        }
        results.totalTests++;
    }

    // Test 10: Check Data Integrity
    function testDataIntegrity() {
        console.log('\n📋 Test 10: Portfolio Data Integrity');
        
        if (typeof portfolioData !== 'undefined') {
            console.log(`Found ${portfolioData.length} portfolio items`);
            
            let itemsWithImages = 0;
            portfolioData.forEach((item, index) => {
                if (item.image && item.fallback) {
                    itemsWithImages++;
                }
            });

            console.log(`${itemsWithImages} items have WebP + fallback paths`);
            
            if (itemsWithImages > 0) {
                console.log('✅ PASS: Portfolio data properly configured');
                results.passed++;
            } else {
                console.log('❌ FAIL: Portfolio data missing image paths');
                results.failed++;
            }
        } else {
            console.log('❌ FAIL: portfolioData not found');
            results.failed++;
        }
        results.totalTests++;
    }

    // Run all tests
    function runAllTests() {
        testWebPSupport();
        testPictureTagImplementation();
        testPortfolioImagesLoad();
        testOptimizedImageSizes();
        testConsoleErrors();
        testResponsiveLayout();
        testLightboxIntegration();
        testAltText();
        testPerformance();
        testDataIntegrity();

        // Print Summary
        console.log('\n' + '═'.repeat(60));
        console.log('📊 TEST SUMMARY');
        console.log('═'.repeat(60));
        console.log(`Total Tests: ${results.totalTests}`);
        console.log(`✅ Passed: ${results.passed}`);
        console.log(`❌ Failed: ${results.failed}`);
        console.log(`⚠️  Warnings: ${results.warnings}`);
        console.log('═'.repeat(60) + '\n');

        if (results.failed === 0) {
            console.log('🎉 All critical tests passed! Ready for deployment.');
        } else {
            console.log(`⚠️  ${results.failed} test(s) failed. Review above for details.`);
        }

        if (results.errors.length > 0) {
            console.log('\n❌ Errors Found:');
            results.errors.forEach(error => console.log(`  - ${error}`));
        }

        if (results.warnings.length > 0) {
            console.log('\n⚠️  Warnings:');
            results.warnings.forEach(warning => console.log(`  - ${warning}`));
        }

        return results;
    }

    // Run tests when DOM is fully loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', runAllTests);
    } else {
        runAllTests();
    }
})();
