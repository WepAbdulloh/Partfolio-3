       // Loading screen
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.getElementById('loading').classList.add('hidden');
            }, 1000);
        });

        // Create floating particles
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 50;

            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 6 + 's';
                particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
                particlesContainer.appendChild(particle);
            }
        }
        // Enhanced scroll animation observer
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        if (entry.target.classList.contains('skill-card')) {
                            entry.target.classList.add('fall-animation');
                            // Animate progress bars
                            const progressFill = entry.target.querySelector('.progress-fill');
                            if (progressFill) {
                                setTimeout(() => {
                                    progressFill.style.width = progressFill.dataset.width;
                                }, 500);
                            }
                        } else if (entry.target.classList.contains('project-card')) {
                            entry.target.classList.add('scale-in');
                        } else if (entry.target.classList.contains('contact-item')) {
                            entry.target.classList.add('slide-left');
                        } else {
                            entry.target.classList.add('fall-animation');
                        }
                    }, index * 100);
                }
            });
        }, observerOptions);

        // Initialize animations
        document.addEventListener('DOMContentLoaded', () => {
            createParticles();

            // Hero animations with staggered timing
            setTimeout(() => {
                document.querySelector('.hero-content h1').classList.add('fall-animation');
            }, 500);
            
            setTimeout(() => {
                document.querySelector('.hero-content .subtitle').classList.add('slide-left');
            }, 800);
            
            setTimeout(() => {
                document.querySelector('.hero-content .description').classList.add('slide-right');
            }, 1100);
            
            setTimeout(() => {
                document.querySelector('.cta-buttons').classList.add('scale-in');
            }, 1400);

            // Observe all animated elements
            const animatedElements = document.querySelectorAll('.section-title, .profile-card, .about-text, .skill-card, .project-card, .contact-form, .contact-item');
            animatedElements.forEach(el => observer.observe(el));
        });

        // Enhanced navbar behavior
        let lastScrollTop = 0;
        const navbar = document.getElementById('navbar');

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > 100) {
                navbar.classList.add('visible');
            } else {
                navbar.classList.remove('visible');
            }
            
            lastScrollTop = scrollTop;
        });

        // Smooth scrolling for navigation
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                const offsetTop = targetSection.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            });
        });

        // Enhanced form submission
        document.querySelector('.contact-form').addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Add loading state to button
            const submitButton = e.target.querySelector('.submit-button');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Yuborilmoqda...';
            submitButton.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                alert('Xabaringiz muvaffaqiyatli yuborildi! 24 soat ichida javob beramiz.');
                e.target.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 2000);
        });

        // Project buttons with enhanced interactions
        document.querySelectorAll('.project-button').forEach(button => {
            button.addEventListener('click', (e) => {
                const isDemo = button.textContent.includes('Demo');
                const projectName = button.closest('.project-card').querySelector('h3').textContent;
                
                if (isDemo) {
                    alert(`${projectName} loyihasining demo versiyasi tez orada ishga tushadi!`);
                } else {
                    alert(`${projectName} loyihasining kodini GitHub'da ko'rishingiz mumkin!`);
                }
            });
        });

        // Add hover effects for cards
        document.querySelectorAll('.skill-card, .project-card, .contact-item').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });

        // Social links functionality
        document.querySelectorAll('.social-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const platform = link.textContent;
                let platformName = '';
                
                switch(platform) {
                    case '📘': platformName = 'Facebook'; break;
                    case '📷': platformName = 'Instagram'; break;
                    case '🐦': platformName = 'Twitter'; break;
                    case '💼': platformName = 'LinkedIn'; break;
                    case '📺': platformName = 'YouTube'; break;
                }
                
                alert(`${platformName} sahifamga tashrif buyuring!`);
            });
        });

        // Add typing effect to hero title
        function typeWriter(element, text, speed = 100) {
            let i = 0;
            element.innerHTML = '';
            
            function type() {
                if (i < text.length) {
                    element.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                }
            }
            type();
        }

        // Initialize typing effect after page load
        setTimeout(() => {
            const heroTitle = document.querySelector('.hero-content h1');
            const originalText = heroTitle.textContent;
            typeWriter(heroTitle, originalText, 80);
        }, 1500);




        (function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'96ed7e4127f3a9d3',t:'MTc1NTE0MzQ4MC4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();