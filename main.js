// 1. Инициализация Lenis (Ultra-smooth scroll)
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// 2. Анимация загрузки (Preloader)
window.onload = () => {
    const loader = document.querySelector('.loader');
    gsap.to(loader, {
        yPercent: -100,
        duration: 1,
        ease: "power4.inOut",
        delay: 0.5,
        onComplete: () => {
            // Запуск анимации Hero после лоадера
            initHeroAnimations();
        }
    });
};

// 3. Регистрация GSAP плагинов
gsap.registerPlugin(ScrollTrigger);

// 4. Анимация появления заголовков (Reveal Effect)
function initHeroAnimations() {
    gsap.from(".hero-content h1", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out"
    });

    gsap.from(".hero-content p", {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: "power3.out"
    });

    gsap.from(".action-row", {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        delay: 0.5,
        ease: "back.out(1.7)"
    });
}

// 5. Анимированные цифры (Stats Counter)
const stats = document.querySelectorAll('.num-animated');

stats.forEach(stat => {
    const target = +stat.getAttribute('data-target');
    
    ScrollTrigger.create({
        trigger: stat,
        start: "top 90%",
        onEnter: () => {
            let count = 0;
            const updateCount = () => {
                const increment = target / 50;
                if (count < target) {
                    count += increment;
                    stat.innerText = Math.ceil(count);
                    setTimeout(updateCount, 30);
                } else {
                    stat.innerText = target;
                }
            };
            updateCount();
        }
    });
});

// 6. Эффект "Липких" карточек методологии
gsap.utils.toArray('.step-box').forEach((step, i) => {
    gsap.from(step, {
        scrollTrigger: {
            trigger: step,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        x: i % 2 === 0 ? -50 : 50, // Чередование сторон появления
        duration: 1,
        ease: "power2.out"
    });
});

// 7. Параллакс эффект для карточек курсов
gsap.utils.toArray('.course-card-premium').forEach(card => {
    const image = card.querySelector('.card-image');
    
    gsap.to(image, {
        scrollTrigger: {
            trigger: card,
            scrub: true
        },
        scale: 1.2,
        ease: "none"
    });
});

// 8. Смена цвета Navbar при скролле
const navbar = document.querySelector('.main-nav');
ScrollTrigger.create({
    start: 'top -100',
    onUpdate: (self) => {
        if (self.direction === 1) {
            navbar.style.background = "rgba(5, 5, 5, 0.95)";
            navbar.style.padding = "15px 5%";
        } else {
            navbar.style.background = "linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)";
            navbar.style.padding = "30px 5%";
        }
    }
});

// 9. Инициализация AOS (для простых анимаций появления)
AOS.init({
    duration: 800,
    once: true,
    offset: 100
});

// Ждем полной загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById("loginModal");
    const loginForm = document.getElementById("loginForm");
    const closeBtn = document.querySelector(".close-modal");
    const errorMsg = document.getElementById("loginError");

    // Выбираем конкретные кнопки по тексту или классам
    const cabinetBtn = document.querySelector('.nav-right .btn-outline'); // Личный кабинет
    const startBtn = document.querySelector('.hero-content .btn-filled'); // Начать обучение
    const consultBtn = document.querySelector('.cta-section .btn-filled'); // Получить консультацию

    const allTriggers = [cabinetBtn, startBtn, consultBtn];

    // Функция открытия
    const openModal = (e) => {
        if(e) e.preventDefault();
        modal.style.display = "flex";
        document.body.style.overflow = "hidden";
    };

    // Навешиваем событие на каждую кнопку
    allTriggers.forEach(btn => {
        if (btn) {
            btn.onclick = openModal;
        }
    });

    // Закрытие
    if (closeBtn) {
        closeBtn.onclick = () => {
            modal.style.display = "none";
            document.body.style.overflow = "auto";
        };
    }

    // Логика входа
    if (loginForm) {
        loginForm.onsubmit = (e) => {
            e.preventDefault();
            const user = document.getElementById("username").value;
            const pass = document.getElementById("password").value;

            if ((user === 'admin' && pass === 'admin') || (user === 'user' && pass === 'user')) {
                alert(`Успешный вход! Роль: ${user}`);
                modal.style.display = "none";
                document.body.style.overflow = "auto";
                // Здесь можно добавить: window.location.href = "/dashboard";
            } else {
                errorMsg.style.display = "block";
                // Эффект тряски формы при ошибке
                gsap.to(".modal-content", { x: -10, duration: 0.05, repeat: 5, yoyo: true });
            }
        };
    }
});

// Функция инициализации анимаций Hero
function initHeroAnimations() {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    // 1. Анимация заголовка (вылет строк)
    tl.from(".hero-title .line", {
        y: 100,
        rotateX: -20,
        duration: 1.5,
        stagger: 0.2,
        opacity: 0
    });

    // 2. Появление подзаголовка
    tl.from(".hero-subtitle", {
        x: -50,
        opacity: 0,
        duration: 1
    }, "-=1");

    // 3. Появление кнопки и статистики
    tl.from(".action-row", {
        y: 30,
        opacity: 0,
        duration: 0.8
    }, "-=0.5");

    // 4. Легкое покачивание аватаров
    gsap.to(".avatar-stack img", {
        y: -5,
        stagger: 0.1,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });
}

// Ждем полной загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Инициализация Lenis (если она еще не инициализирована в другом месте)
    const lenis = new Lenis();
    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // 2. Логика скролла для кнопки "Начать обучение"
    const startBtn = document.getElementById('startEducation');
    const ctaSection = document.getElementById('cta');

    if (startBtn && ctaSection) {
        startBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Отменяем стандартное поведение
            
            // Если Lenis работает, используем его метод для идеальной плавности
            lenis.scrollTo(ctaSection, {
                offset: -50,    // небольшой отступ сверху
                duration: 1.5,  // длительность анимации в секундах
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) // эффект замедления
            });
        });
    }

    // 3. Убираем лоадер (раз он у вас есть в HTML, его надо скрыть)
    const loader = document.querySelector('.loader');
    if (loader) {
        setTimeout(() => {
            loader.style.display = 'none';
        }, 1500);
    }
});



