// Get all the carousel images
const images = document.querySelectorAll('.carousel-image');
let currentIndex = 0;

// show a specific image
function showImage(index) {
    images.forEach((img, i) => {
        img.classList.remove('active');
        
        // Calculate offset from current index
        let offset = (i - index + images.length) % images.length;
        
        if (offset === 0) {
            // active image
            img.classList.add('active');
            img.style.transform = 'translate(0, 0)';
            img.style.opacity = '1';
            img.style.zIndex = '3';
        } else if (offset === 1) {
            // first image behind
            img.style.transform = 'translate(10px, 10px)';
            img.style.opacity = '0.7';
            img.style.zIndex = '2';
        } else if (offset === 2) {
            // second image behind
            img.style.transform = 'translate(20px, 20px)';
            img.style.opacity = '0.5';
            img.style.zIndex = '1';
        }
    });
}

// Function to go to the next image
function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
}

// Initialize - show the first image
showImage(0);

// Click anywhere on carousel to go to next image
document.querySelector('.photo-carousel').addEventListener('click', nextImage);