/**
 * DUNE: ARRAGAN DOMINION - Landing Page
 * JavaScript para interacciones y efectos visuales
 * ========================================
 */

// ===== Configuración Global =====
const CONFIG = {
    loaderDuration: 2500,      // Duración del loader (ms)
    cursorFollowSpeed: 0.15,   // Velocidad de seguimiento del cursor
    particleCount: 30,        // Número de partículas en el hero
    scrollThreshold: 100,      // Umbral para mostrar navegación al hacer scroll
    tiltStrength: 5,           // Intensidad del efecto tilt en cards
};

// ===== Variables de Estado =====
let state = {
    loaderComplete: false,
    cursorPos: { x: -100, y: -100 },
    targetCursorPos: { x: -100, y: -100 },
    cursorVelocity: { x: 0, y: 0 },
    lastCursorPos: { x: -100, y: -100 },
    isHovering: false,
    isClicking: false,
    navVisible: false,
    particlesCreated: false,
};

// ===== Elementos DOM =====
const elements = {};

// ===== Utilidades =====
const utils = {
    /**
     * Inicializa las referencias a elementos DOM
     */
    initElements() {
        elements.cursor = document.getElementById('cursor');
        elements.loader = document.getElementById('loader');
        elements.loaderBar = document.getElementById('loader-bar');
        elements.loaderText = document.getElementById('loader-text');
        elements.nav = document.querySelector('.nav');
        elements.hero = document.getElementById('hero');
        elements.heroSubtitle = document.getElementById('hero-subtitle');
        elements.heroBadge = document.getElementById('hero-badge');
        elements.btnDownloadHero = document.getElementById('btn-download-hero');
        elements.heroParticles = document.getElementById('hero-particles');
        elements.features = document.querySelectorAll('.feature-card');
        elements.loreText = document.getElementById('lore-text');
        elements.downloadBtns = document.querySelectorAll('.download-btn');
        elements.socialBtns = document.querySelectorAll('.social-btn, .footer-link, .nav-link');
    },

    /**
     * Genera un número aleatorio en un rango
     */
    random(min, max) {
        return Math.random() * (max - min) + min;
    },

    /**
     * Detecta si el dispositivo es táctil
     */
    isTouchDevice() {
        return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    },

    /**
     * Calcula la distancia entre dos puntos
     */
    distance(x1, y1, x2, y2) {
        return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    },

    /**
     * Easing función
     */
    easeOutExpo(t) {
        return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    },
};

// ===== Custom Cursor =====
const cursor = {
    /**
     * Inicializa el cursor personalizado
     */
    init() {
        if (utils.isTouchDevice()) {
            document.body.style.cursor = 'auto';
            elements.cursor?.remove();
            return;
        }

        document.addEventListener('mousemove', this.handleMove.bind(this));
        document.addEventListener('mousedown', this.handleClick.bind(this));
        document.addEventListener('mouseup', this.handleRelease.bind(this));
        
        // Elementos que activan el estado hovering
        const interactiveElements = document.querySelectorAll('a, button, .feature-card, .trailer-play');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => this.setHover(true));
            el.addEventListener('mouseleave', () => this.setHover(false));
        });

        this.animate();
    },

    /**
     * Manejador de movimiento del mouse
     */
    handleMove(e) {
        state.targetCursorPos.x = e.clientX;
        state.targetCursorPos.y = e.clientY;
    },

    /**
     * Manejador de click
     */
    handleClick() {
        state.isClicking = true;
    },

    /**
     * Manejador de release
     */
    handleRelease() {
        state.isClicking = false;
    },

    /**
     * Establece el estado hovering
     */
    setHover(isHovering) {
        state.isHovering = isHovering;
    },

    /**
     * Animación del cursor
     */
    animate() {
        // Suavizado del movimiento
        state.cursorPos.x += (state.targetCursorPos.x - state.cursorPos.x) * CONFIG.cursorFollowSpeed;
        state.cursorPos.y += (state.targetCursorPos.y - state.cursorPos.y) * CONFIG.cursorFollowSpeed;

        if (!elements.cursor) return;

        // Aplicar posición
        elements.cursor.style.left = `${state.cursorPos.x}px`;
        elements.cursor.style.top = `${state.cursorPos.y}px`;

        // Aplicar clases de estado
        if (state.isHovering) {
            elements.cursor.classList.add('hovering');
        } else {
            elements.cursor.classList.remove('hovering');
        }

        if (state.isClicking) {
            elements.cursor.classList.add('clicking');
        } else {
            elements.cursor.classList.remove('clicking');
        }

        requestAnimationFrame(() => this.animate());
    },
};

// ===== Loader =====
const loader = {
    /**
     * Inicializa el loader
     */
    init() {
        const messages = [
            'INICIALIZANDO SISTEMA...',
            'CARGANDO RECURSOS...',
            'CALIBRANDO SENSORES...',
            'CONECTANDO A ARRAGAN DOMINION...',
            'LISTO PARA EL USUARIO',
        ];

        let progress = 0;
        let messageIndex = 0;
        const updateInterval = CONFIG.loaderDuration / messages.length;

        const interval = setInterval(() => {
            progress += 100 / messages.length;
            
            // Actualizar barra
            if (elements.loaderBar) {
                elements.loaderBar.style.width = `${Math.min(progress, 100)}%`;
            }

            // Actualizar texto
            if (elements.loaderText && messageIndex < messages.length) {
                elements.loaderText.textContent = messages[messageIndex];
                messageIndex++;
            }

            // Completar
            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(() => this.complete(), 300);
            }
        }, updateInterval);
    },

    /**
     * Completa el loader y esconde la pantalla
     */
    complete() {
        state.loaderComplete = true;
        
        // Esconder loader con transición
        if (elements.loader) {
            elements.loader.classList.add('hidden');
        }

        // Iniciar animaciones del hero
        hero.init();
        
        // Iniciar animaciones del lore
        lore.init();
    },
};

// ===== Hero Section =====
const hero = {
    /**
     * Inicializa las animaciones del hero
     */
    init() {
        // Crear partículas
        this.createParticles();
        
        // Animar subtítulo
        this.animateSubtitle();
    },

    /**
     * Crea partículas flotantes
     */
    createParticles() {
        if (state.particlesCreated || !elements.heroParticles) return;

        const particleCount = CONFIG.particleCount;
        const container = elements.heroParticles;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Propiedades aleatorias
            const left = utils.random(5, 95);
            const delay = utils.random(0, 8);
            const duration = utils.random(6, 12);
            const size = utils.random(1, 3);

            particle.style.cssText = `
                left: ${left}%;
                width: ${size}px;
                height: ${size}px;
                animation-delay: ${delay}s;
                animation-duration: ${duration}s;
            `;

            container.appendChild(particle);
        }

        state.particlesCreated = true;
    },

    /**
     * Animación打字机 del subtítulo
     */
    animateSubtitle() {
        if (!elements.heroSubtitle) return;

        const text = elements.heroSubtitle.textContent;
        elements.heroSubtitle.textContent = '';
        elements.heroSubtitle.style.opacity = '1';
        
        let index = 0;
        const typeInterval = setInterval(() => {
            if (index < text.length) {
                elements.heroSubtitle.textContent += text[index];
                index++;
            } else {
                clearInterval(typeInterval);
            }
        }, 50);
    },
};

// ===== Features =====
const features = {
    /**
     * Inicializa los efectos en las cards
     */
    init() {
        elements.features.forEach(card => {
            card.addEventListener('mousemove', this.handleTilt.bind(this));
            card.addEventListener('mouseleave', this.handleReset.bind(this));
        });
    },

    /**
     * Efecto tilt en las cards
     */
    handleTilt(e) {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / centerY * -CONFIG.tiltStrength;
        const rotateY = (x - centerX) / centerX * CONFIG.tiltStrength;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    },

    /**
     * Reset del efecto tilt
     */
    handleReset(e) {
        const card = e.currentTarget;
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    },
};

// ===== Lore =====
const lore = {
    /**
     * Inicializa las animaciones del lore
     */
    init() {
        // El CSS ya maneja las animaciones de escritura
        // Esta función puede expandir efectos adicionales
        console.log('Lore animations initialized');
    },
};

// ===== Navigation =====
const navigation = {
    /**
     * Inicializa la navegación
     */
    init() {
        window.addEventListener('scroll', this.handleScroll.bind(this));
        
        // Smooth scroll para los enlaces
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', this.handleSmoothScroll.bind(this));
        });
    },

    /**
     * Manejador de scroll
     */
    handleScroll() {
        const scrollY = window.scrollY;
        
        if (scrollY > CONFIG.scrollThreshold && !state.navVisible) {
            state.navVisible = true;
            if (elements.nav) {
                elements.nav.classList.add('visible');
            }
        } else if (scrollY <= CONFIG.scrollThreshold && state.navVisible) {
            state.navVisible = false;
            if (elements.nav) {
                elements.nav.classList.remove('visible');
            }
        }
    },

    /**
     * Smooth scroll
     */
    handleSmoothScroll(e) {
        const href = e.currentTarget.getAttribute('href');
        if (!href || href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        }
    },
};

// ===== Download Buttons =====
const downloadBtns = {
    /**
     * Inicializa los botones de descarga
     */
    init() {
        elements.downloadBtns.forEach(btn => {
            btn.addEventListener('click', this.handleDownload.bind(this));
        });
    },

/**
     * Manejador de descarga
     */
    handleDownload(e) {
        e.preventDefault();
        const platform = e.currentTarget.dataset.platform;
        
        // Simular descarga (aquí puedes integrar tu sistema real)
        console.log(`Iniciando descarga para: ${platform}`);
        
        // Feedback visual al usuario - sin cambiar el tamaño del botón
        // Solo cambiamos el texto del nombre de plataforma
        const platformName = e.currentTarget.querySelector('.platform-name');
        const originalText = platformName ? platformName.textContent : '';
        
        if (platformName) {
            platformName.textContent = 'DESCARGANDO...';
        }
        
        // Mensaje después de 1.5 segundos
        setTimeout(() => {
            if (platformName) {
                platformName.textContent = originalText;
            }
            // Aquí mostrarías el prompt de descarga real
            alert(`La descarga para ${platform.toUpperCase()} comenzará pronto.\n\n(Nota: Esta es una página de demostración)`);
        }, 1500);
    },
};

// ===== Hover Effects =====
const hoverEffects = {
    /**
     * Inicializa los efectos hover
     */
    init() {
        // Botones sociales
        elements.socialBtns.forEach(btn => {
            btn.addEventListener('mouseenter', this.handleEnter.bind(this));
            btn.addEventListener('mouseleave', this.handleLeave.bind(this));
        });
    },

    /**
     * Efecto al entrar
     */
    handleEnter(e) {
        // Sonido sutil (opcional - comentar si no deseas sonido)
        // this.playHoverSound();
    },

    /**
     * Efecto al salir
     */
    handleLeave(e) {
        // Cleanup si es necesario
    },

    /**
     * Reproduce sonido sutil al hacer hover
     * Nota: Descomenta para habilitar
    
    playHoverSound() {
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            
            oscillator.frequency.value = 800;
            oscillator.type = 'sine';
            gainNode.gain.value = 0.02;
            gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
            
            oscillator.start();
            oscillator.stop(audioCtx.currentTime + 0.1);
        } catch (e) {
            // Silenciar errores de audio
        }
    }
    */
};

// ===== Parallax Effect =====
const parallax = {
    /**
     * Inicializa el efecto parallax
     */
    init() {
        window.addEventListener('scroll', this.handleScroll.bind(this));
    },

    /**
     * Manejador de scroll paraefecto parallax
     */
    handleScroll() {
        const scrollY = window.scrollY;
        
        // Parallax en el hero
        if (elements.hero) {
            const heroBg = elements.hero.querySelector('.hero-bg');
            if (heroBg) {
                heroBg.style.transform = `translateY(${scrollY * 0.3}px)`;
            }
        }
    },
};

// ===== Intersection Observer =====
const scrollAnimations = {
    /**
     * Inicializa las animaciones activadas por scroll
     */
    init() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1,
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observar elementos con clase 'animate-on-scroll'
        document.querySelectorAll('.feature-card, .trailer-container, .download-container').forEach(el => {
            el.classList.add('animate-on-scroll');
            observer.observe(el);
        });
    },
};

// ===== Sonido (Opcional) =====
const sound = {
    /**
     * Sonido de click (opcional)
     */
    playClick() {
        // Implementación opcional - mantener comentada
        /*
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            
            oscillator.frequency.value = 600;
            oscillator.type = 'square';
            gainNode.gain.value = 0.05;
            gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
            
            oscillator.start();
            oscillator.stop(audioCtx.currentTime + 0.08);
        } catch (e) {}
        */
    },
};

// ===== Inicialización Principal =====
function init() {
    console.log('%c DUNE: ARRAGAN DOMINION ', 'background: #FFC300; color: #000; padding: 5px 10px; font-family: monospace;');
    console.log('%c Iniciando sistema... ', 'color: #FF8C00;');
    
    // Inicializar elementos
    utils.initElements();
    
    // Inicializar sistemas
    cursor.init();
    loader.init();
    navigation.init();
    features.init();
    downloadBtns.init();
    hoverEffects.init();
    parallax.init();
    scrollAnimations.init();
    
    // Ocultar loader si está deshabilitado en config
    if (CONFIG.loaderDuration <= 0 && elements.loader) {
        elements.loader.classList.add('hidden');
        hero.init();
        lore.init();
    }
    
    console.log('%c Sistema listo. ', 'color: #27ca40;');
}

// ===== Event Listeners =====
document.addEventListener('DOMContentLoaded', init);

// ===== Exportar para debugging =====
window.duneApp = {
    config: CONFIG,
    state: state,
    utils: utils,
};