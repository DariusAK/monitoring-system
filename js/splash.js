class SplashScreen {
    constructor() {
        this.currentSlide = 0;
        this.slides = document.querySelectorAll('.slide');
        this.dots = document.querySelectorAll('.dot');
        this.totalSlides = this.slides.length;
        this.autoSlideInterval = null;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.showSlide(this.currentSlide);
        this.startAutoSlide();
    }
    
    setupEventListeners() {
        // Navigation arrows
        document.querySelector('.prev-arrow').addEventListener('click', () => {
            this.prevSlide();
            this.resetAutoSlide();
        });
        
        document.querySelector('.next-arrow').addEventListener('click', () => {
            this.nextSlide();
            this.resetAutoSlide();
        });
        
        // Navigation dots
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.showSlide(index);
                this.resetAutoSlide();
            });
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                this.prevSlide();
                this.resetAutoSlide();
            } else if (e.key === 'ArrowRight') {
                this.nextSlide();
                this.resetAutoSlide();
            }
        });
        
        // Touch swipe for mobile
        this.setupTouchEvents();
    }
    
    setupTouchEvents() {
        const slider = document.querySelector('.slider');
        let touchStartX = 0;
        let touchEndX = 0;
        
        slider.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, false);
        
        slider.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        }, false);
    }
    
    handleSwipe() {
        const swipeThreshold = 50;
        
        if (touchEndX < touchStartX - swipeThreshold) {
            this.nextSlide();
        } else if (touchEndX > touchStartX + swipeThreshold) {
            this.prevSlide();
        }
        
        this.resetAutoSlide();
    }
    
    showSlide(index) {
        // Hide all slides
        this.slides.forEach(slide => slide.classList.remove('active'));
        this.dots.forEach(dot => dot.classList.remove('active'));
        
        // Show current slide
        this.slides[index].classList.add('active');
        this.dots[index].classList.add('active');
        
        this.currentSlide = index;
    }
    
    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
        this.showSlide(this.currentSlide);
    }
    
    prevSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.showSlide(this.currentSlide);
    }
    
    startAutoSlide() {
        this.autoSlideInterval = setInterval(() => {
            this.nextSlide();
        }, 5000); // Change slide every 5 seconds
    }
    
    resetAutoSlide() {
        clearInterval(this.autoSlideInterval);
        this.startAutoSlide();
    }
}

// Initialize splash screen when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SplashScreen();
});

// Navigation functions
function navigateToDashboard() {
    // Add a nice transition effect
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        window.location.href = 'index.html'; // Redirect to main dashboard
    }, 500);
}

function showLogin() {
    // You can implement a login modal here
    alert('Login functionality will be implemented here. For now, click "Get Started" to continue to the dashboard.');
    
    // Example of what this could be:
    // const loginModal = new LoginModal();
    // loginModal.show();
}

// Add some interactive effects
document.querySelector('.get-started-btn').addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-2px) scale(1.05)';
});

document.querySelector('.get-started-btn').addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
});

// Add loading animation for better user experience
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    document.body.style.transition = 'opacity 0.5s ease';
});