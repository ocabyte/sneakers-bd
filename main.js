// WoolTech E-commerce JavaScript
class WoolTechApp {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('wooltech-cart')) || [];
        this.init();
    }

    init() {
        this.initAnimations();
        this.initTypedText();
        this.initScrollReveal();
        this.initWoolChart();
        this.initProductCarousel();
        this.initCart();
        this.initTechExplorer();
        this.initCounters();
        this.bindEvents();
    }

    initAnimations() {
        // Initialize Splitting.js for text animations
        if (typeof Splitting !== 'undefined') {
            Splitting();
            
            // Animate split text on load
            anime({
                targets: '.splitting .char',
                opacity: [0, 1],
                translateY: [20, 0],
                delay: anime.stagger(50),
                duration: 800,
                easing: 'easeOutExpo'
            });
        }
    }

    initTypedText() {
        if (typeof Typed !== 'undefined') {
            new Typed('#typed-text', {
                strings: [
                    'Revolutionary wool technology meets contemporary design',
                    'Sustainable comfort for the modern urban lifestyle',
                    'Where natural fibers embrace cutting-edge innovation'
                ],
                typeSpeed: 50,
                backSpeed: 30,
                backDelay: 2000,
                loop: true,
                showCursor: true,
                cursorChar: '|'
            });
        }
    }

    initScrollReveal() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    
                    anime({
                        targets: element,
                        opacity: [0, 1],
                        translateY: [30, 0],
                        duration: 800,
                        easing: 'easeOutExpo',
                        delay: element.dataset.delay || 0
                    });
                    
                    observer.unobserve(element);
                }
            });
        }, observerOptions);

        // Observe all reveal elements
        document.querySelectorAll('.reveal-up').forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.dataset.delay = index * 100;
            observer.observe(el);
        });
    }

    initWoolChart() {
        if (typeof echarts === 'undefined') return;

        const chartDom = document.getElementById('wool-chart');
        if (!chartDom) return;

        const myChart = echarts.init(chartDom);
        
        const option = {
            backgroundColor: 'transparent',
            tooltip: {
                trigger: 'item',
                backgroundColor: '#FEFCF8',
                borderColor: '#A8B5A0',
                textStyle: {
                    color: '#2C2C2C'
                }
            },
            legend: {
                orient: 'vertical',
                left: 'left',
                textStyle: {
                    color: '#2C2C2C'
                }
            },
            series: [
                {
                    name: 'Wool Properties',
                    type: 'pie',
                    radius: '50%',
                    data: [
                        { value: 35, name: 'Temperature Regulation', itemStyle: { color: '#A8B5A0' } },
                        { value: 30, name: 'Moisture Management', itemStyle: { color: '#E8E5DD' } },
                        { value: 20, name: 'Odor Resistance', itemStyle: { color: '#F5F1E8' } },
                        { value: 15, name: 'Durability', itemStyle: { color: '#FEFCF8' } }
                    ],
                    emphasis: {
                        itemStyle: {
                            shadowBlur: 10,
                            shadowOffsetX: 0,
                            shadowColor: 'rgba(0, 0, 0, 0.5)'
                        }
                    },
                    animationType: 'scale',
                    animationEasing: 'elasticOut',
                    animationDelay: function (idx) {
                        return Math.random() * 200;
                    }
                }
            ]
        };

        myChart.setOption(option);

        // Handle window resize
        window.addEventListener('resize', () => {
            myChart.resize();
        });
    }

    initProductCarousel() {
        if (typeof Splide === 'undefined') return;

        const splide = new Splide('#product-carousel', {
            type: 'loop',
            perPage: 3,
            perMove: 1,
            gap: '2rem',
            autoplay: true,
            interval: 4000,
            pauseOnHover: true,
            breakpoints: {
                1024: {
                    perPage: 2,
                },
                640: {
                    perPage: 1,
                }
            }
        });

        splide.mount();
    }

    initCart() {
        this.updateCartDisplay();
    }

    initTechExplorer() {
        const techItems = document.querySelectorAll('.tech-item');
        
        techItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                anime({
                    targets: item,
                    scale: 1.02,
                    duration: 300,
                    easing: 'easeOutQuad'
                });
            });

            item.addEventListener('mouseleave', () => {
                anime({
                    targets: item,
                    scale: 1,
                    duration: 300,
                    easing: 'easeOutQuad'
                });
            });
        });
    }

    initCounters() {
        const counters = document.querySelectorAll('[data-count]');
        
        const observerOptions = {
            threshold: 0.5
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.dataset.count);
                    
                    anime({
                        targets: { value: 0 },
                        value: target,
                        duration: 2000,
                        easing: 'easeOutExpo',
                        update: function(anim) {
                            counter.textContent = Math.round(anim.animatables[0].target.value);
                        }
                    });
                    
                    observer.unobserve(counter);
                }
            });
        }, observerOptions);

        counters.forEach(counter => observer.observe(counter));
    }

    bindEvents() {
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Cart icon click animation
        const cartIcon = document.getElementById('cart-icon');
        if (cartIcon) {
            cartIcon.addEventListener('click', (e) => {
                if (this.cart.length === 0) {
                    e.preventDefault();
                    this.showNotification('Your cart is empty. Add some products first!');
                }
            });
        }
    }

    addToCart(id, name, price) {
        const existingItem = this.cart.find(item => item.id === id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                id: id,
                name: name,
                price: price,
                quantity: 1,
                image: this.getProductImage(id)
            });
        }
        
        this.saveCart();
        this.updateCartDisplay();
        this.animateCartAdd();
        this.showNotification(`${name} added to cart!`);
    }

    getProductImage(id) {
        const imageMap = {
            'urban-walker': 'resources/product-showcase.png',
            'city-high': 'resources/product-showcase.png',
            'metro-slip': 'resources/product-showcase.png'
        };
        return imageMap[id] || 'resources/product-showcase.png';
    }

    saveCart() {
        localStorage.setItem('wooltech-cart', JSON.stringify(this.cart));
    }

    updateCartDisplay() {
        const cartCount = document.getElementById('cart-count');
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        
        if (cartCount) {
            if (totalItems > 0) {
                cartCount.textContent = totalItems;
                cartCount.classList.remove('hidden');
            } else {
                cartCount.classList.add('hidden');
            }
        }
    }

    animateCartAdd() {
        const cartIcon = document.getElementById('cart-icon');
        if (cartIcon) {
            cartIcon.classList.add('cart-bounce');
            setTimeout(() => {
                cartIcon.classList.remove('cart-bounce');
            }, 600);
        }
    }

    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'fixed top-24 right-6 bg-sage text-warm-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300';
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Animate out and remove
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Utility functions
function scrollToTechnology() {
    document.getElementById('technology').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.woolTechApp = new WoolTechApp();
});

// Handle page visibility changes for performance
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when page is hidden
        anime.running.forEach(animation => animation.pause());
    } else {
        // Resume animations when page is visible
        anime.running.forEach(animation => animation.play());
    }
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WoolTechApp;
}