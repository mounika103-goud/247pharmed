// Cube Carousel Functionality
document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.querySelector('.cube-carousel');
    const slides = document.querySelectorAll('.expert-slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentIndex = 0;
    const slideCount = slides.length;
    const visibleSlides = 4; // Number of slides visible at once
    
    // Update carousel position
    function updateCarousel() {
        const slideWidth = slides[0].offsetWidth;
        carousel.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
        
        // Add cube animation to all visible slides
        slides.forEach((slide, index) => {
            if (index >= currentIndex && index < currentIndex + visibleSlides) {
                slide.querySelector('.expert-card').classList.add('cube-animate');
                setTimeout(() => {
                    slide.querySelector('.expert-card').classList.remove('cube-animate');
                }, 1000);
            }
        });
    }
    
    // Next button click
    nextBtn.addEventListener('click', () => {
        if (currentIndex < slideCount - visibleSlides) {
            currentIndex++;
            updateCarousel();
        } else {
            // Loop back to start
            currentIndex = 0;
            updateCarousel();
        }
    });
    
    // Previous button click
    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        } else {
            // Loop to end
            currentIndex = slideCount - visibleSlides;
            updateCarousel();
        }
    });
    
    // Auto-rotate every 5 seconds
    setInterval(() => {
        if (currentIndex < slideCount - visibleSlides) {
            currentIndex++;
        } else {
            currentIndex = 0;
        }
        updateCarousel();
    }, 5000);
    
    // Initialize carousel
    updateCarousel();
    
    // Responsive adjustment for visible slides
    function adjustVisibleSlides() {
        const width = window.innerWidth;
        if (width < 768) {
            visibleSlides = 1;
        } else if (width < 992) {
            visibleSlides = 2;
        } else if (width < 1200) {
            visibleSlides = 3;
        } else {
            visibleSlides = 4;
        }
        updateCarousel();
    }
    
    window.addEventListener('resize', adjustVisibleSlides);
    adjustVisibleSlides();
});