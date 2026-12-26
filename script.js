// Disable right-click and drag on images across all gallery pages
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('.work-item img, .club55-item img, .print-image img, .horizontal-item img');
    
    images.forEach(img => {
        // Prevent right-click
        img.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            return false;
        });
        
        // Prevent drag
        img.addEventListener('dragstart', function(e) {
            e.preventDefault();
            return false;
        });
    });
});

// Once the first screen has loaded, fetch the remaining grid photos in the
// background so they are ready before the visitor scrolls to them
window.addEventListener('load', function() {
    document.querySelectorAll('.work-grid-item img, .studio-item img').forEach(img => {
        img.loading = 'eager';
    });
});
