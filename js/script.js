// Данные для дипломов
const diplomasData = {
    appraiser: [
        { src: 'images/diplomas/appraiser1.jpg', alt: 'Диплом оценщика 1' },
        { src: 'images/diplomas/appraiser2.jpg', alt: 'Диплом оценщика 2' },
        { src: 'images/diplomas/appraiser3.jpg', alt: 'Диплом оценщика 3' }
    ],
    lawyer: [
        { src: 'images/diplomas/lawyer1.jpg', alt: 'Диплом юриста 1' },
        { src: 'images/diplomas/lawyer2.jpg', alt: 'Диплом юриста 2' },
        { src: 'images/diplomas/lawyer3.jpg', alt: 'Диплом юриста 3' }
    ]
};

// Глобальные переменные для слайдера
let currentSlideIndex = 0;
let currentDiplomas = [];

// Автоматическая подгонка высоты карточек специалистов
function adjustSpecialistCardsHeight() {
    const specialistCards = document.querySelectorAll('.specialist-card');
    
    specialistCards.forEach(card => {
        const img = card.querySelector('.specialist-img');
        const info = card.querySelector('.specialist-info');
        
        // Сбрасываем высоту перед расчетом
        card.style.minHeight = 'auto';
        img.style.height = 'auto';
        info.style.height = 'auto';
        
        // Устанавливаем высоту изображения равной высоте информации
        const infoHeight = info.offsetHeight;
        img.style.height = infoHeight + 'px';
        
        // Устанавливаем минимальную высоту для карточки
        card.style.minHeight = infoHeight + 'px';
    });
}

// Открытие модального окна с дипломами
function openDiplomasModal(specialist) {
    currentDiplomas = diplomasData[specialist] || [];
    currentSlideIndex = 0;
    
    if (currentDiplomas.length === 0) {
        alert('Дипломы временно недоступны');
        return;
    }
    
    const modal = document.getElementById('diplomas-modal');
    const modalTitle = document.getElementById('modal-title');
    const sliderTrack = document.getElementById('slider-track');
    
    // Устанавливаем заголовок
    modalTitle.textContent = specialist === 'appraiser' 
        ? 'Дипломы и сертификаты оценщика' 
        : 'Дипломы и сертификаты юриста';
    
    // Очищаем слайдер
    sliderTrack.innerHTML = '';
    
    // Добавляем слайды
    currentDiplomas.forEach((diploma, index) => {
        const slide = document.createElement('div');
        slide.className = 'diploma-slide';
        slide.innerHTML = `<img src="${diploma.src}" alt="${diploma.alt}" data-index="${index}">`;
        sliderTrack.appendChild(slide);
    });
    
    // Обновляем позицию слайдера
    sliderTrack.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
    
    // Обновляем счетчик
    updateSliderCounter();
    
    // Показываем модальное окно
    modal.style.display = 'block';
    
    // Блокируем прокрутку body
    document.body.style.overflow = 'hidden';
}

// Закрытие модального окна
function closeDiplomasModal() {
    const modal = document.getElementById('diplomas-modal');
    modal.style.display = 'none';
    
    // Восстанавливаем прокрутку body
    document.body.style.overflow = 'auto';
}

// Смена слайда
function changeSlide(direction) {
    if (currentDiplomas.length === 0) return;
    
    currentSlideIndex += direction;
    
    // Зацикливание слайдов
    if (currentSlideIndex < 0) {
        currentSlideIndex = currentDiplomas.length - 1;
    } else if (currentSlideIndex >= currentDiplomas.length) {
        currentSlideIndex = 0;
    }
    
    // Обновляем позицию слайдера
    const sliderTrack = document.getElementById('slider-track');
    sliderTrack.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
    
    // Обновляем счетчик
    updateSliderCounter();
}

// Обновление счетчика слайдов
function updateSliderCounter() {
    const currentSlideElement = document.getElementById('current-slide');
    const totalSlidesElement = document.getElementById('total-slides');
    
    currentSlideElement.textContent = currentSlideIndex + 1;
    totalSlidesElement.textContent = currentDiplomas.length;
}

// Закрытие модального окна при клике вне его
window.onclick = function(event) {
    const modal = document.getElementById('diplomas-modal');
    if (event.target === modal) {
        closeDiplomasModal();
    }
}

// Закрытие модального окна по клавише Esc
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeDiplomasModal();
    }
});

// Плавная прокрутка к якорям
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Подсветка активного пункта меню при прокрутке
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav ul li a');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const headerHeight = document.querySelector('header').offsetHeight;
        
        if (window.scrollY >= (sectionTop - headerHeight - 50)) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});

// Анимация появления элементов при прокрутке
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Наблюдаем за элементами, которые должны появляться при прокрутке
document.addEventListener('DOMContentLoaded', function() {
    // Подгонка высоты карточек специалистов
    adjustSpecialistCardsHeight();
    
    const animatedElements = document.querySelectorAll('.specialist-card, .direction-card, .pricing-category, .review-card, .contact-item');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
    
    // Анимация для главной секции
    const heroText = document.querySelector('.hero-text');
    const heroVisual = document.querySelector('.hero-visual');
    
    if (heroText && heroVisual) {
        heroText.style.opacity = '0';
        heroText.style.transform = 'translateX(-50px)';
        heroVisual.style.opacity = '0';
        heroVisual.style.transform = 'translateX(50px)';
        
        setTimeout(() => {
            heroText.style.transition = 'all 0.8s ease';
            heroText.style.opacity = '1';
            heroText.style.transform = 'translateX(0)';
            
            heroVisual.style.transition = 'all 0.8s ease 0.3s';
            heroVisual.style.opacity = '1';
            heroVisual.style.transform = 'translateX(0)';
        }, 300);
    }
});

// Обработчик изменения размера окна
window.addEventListener('resize', function() {
    adjustSpecialistCardsHeight();
});

// Инициализация Lightbox для изображений (если нужно)
if (typeof lightbox !== 'undefined') {
    lightbox.option({
        'resizeDuration': 200,
        'wrapAround': true,
        'imageFadeDuration': 300,
        'positionFromTop': 100
    });
}