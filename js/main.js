/**
 * COMPUFINE - Main Script
 * Handles Canvas Constellations, Sticky Navbar, Smooth Scroll and Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    initCanvasParticles();
    initNavbar();
    initScrollAnimations();
    initContactForm();
});

/* ==========================================================================
   Canvas Particles (Constellations)
   ========================================================================== */
function initCanvasParticles() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    
    // Configuración
    const maxParticles = 80;
    const connectionRadius = 150;
    
    // Colores basados en el tema de Compufine
    const colors = [
        'rgba(43, 95, 127, 0.8)', // accent-blue
        'rgba(0, 184, 212, 0.8)'  // accent-cyan
    ];

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2 + 1;
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }

        update() {
            // Movimiento
            this.x += this.vx;
            this.y += this.vy;

            // Rebote en bordes
            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
    }

    function initParticles() {
        particles = [];
        for (let i = 0; i < maxParticles; i++) {
            particles.push(new Particle());
        }
    }

    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectionRadius) {
                    // Opacidad basada en la distancia
                    const opacity = 1 - (distance / connectionRadius);
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    
                    // Gradiente sutil
                    ctx.strokeStyle = `rgba(0, 184, 212, ${opacity * 0.2})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        drawConnections();
        requestAnimationFrame(animate);
    }

    // Chequear preferencias de usuario para reducir animaciones
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!prefersReducedMotion) {
        window.addEventListener('resize', () => {
            resize();
            initParticles();
        });

        resize();
        initParticles();
        animate();
    }
}

/* ==========================================================================
   Navbar Behavior
   ========================================================================== */
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    // Sticky Header
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle (Básico para esta demo)
    menuToggle?.addEventListener('click', () => {
        // Podríamos togglear una clase para abrir un menú fixed en el futuro
        console.log('Toggle menu');
    });

    // Smooth scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
}

/* ==========================================================================
   Scroll Animations 
   ========================================================================== */
function initScrollAnimations() {
    // Añadir clase setup
    const elementsToAnimate = document.querySelectorAll('.glass-card, .section-header, .stat-item, .contact-info');
    elementsToAnimate.forEach(el => el.classList.add('fade-in'));

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    elementsToAnimate.forEach(el => observer.observe(el));
}

/* ==========================================================================
   Contact Form Validation
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('lead-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const statusEl = form.querySelector('.form-status');
        const submitBtn = form.querySelector('button[type="submit"]');
        
        // Simular envío
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';
        
        setTimeout(() => {
            statusEl.style.color = '#00B8D4'; // accent-cyan
            statusEl.style.marginTop = '16px';
            statusEl.textContent = '¡Gracias! Hemos recibido tu mensaje. Nos pondremos en contacto pronto.';
            form.reset();
            
            submitBtn.disabled = false;
            submitBtn.textContent = 'Enviar Consulta';
            
            setTimeout(() => {
                statusEl.textContent = '';
            }, 5000);
        }, 1500);
    });
}
