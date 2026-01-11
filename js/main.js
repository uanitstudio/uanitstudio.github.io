/**
 * Vibe Coding Guide - Main JavaScript
 * Handles all interactive functionality
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initMobileMenu();
    initToolFilters();
    initComparisonTabs();
    initRecommendationSelector();
    initSmoothScroll();
    initToolSearch();
    initChecklist();
    initAnimations();
});

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Animate hamburger menu
            const spans = menuBtn.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (navLinks.classList.contains('active')) {
                    if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translate(5px, -5px)';
                } else {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                }
            });
        });
        
        // Close menu when clicking on a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const spans = menuBtn.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                });
            });
        });
    }
}

/**
 * Tool Filters on Tools Page
 */
function initToolFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const toolCards = document.querySelectorAll('.tool-card-large');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            
            // Filter cards with animation
            toolCards.forEach(card => {
                const category = card.dataset.category;
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.3s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

/**
 * Comparison Tabs
 */
function initComparisonTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            
            // Update active button
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Show corresponding tab content
            tabContents.forEach(content => {
                if (content.dataset.tab === tabId) {
                    content.classList.add('active');
                } else {
                    content.classList.remove('active');
                }
            });
        });
    });
}

/**
 * Recommendation Selector
 */
function initRecommendationSelector() {
    const levelSelect = document.getElementById('levelSelect');
    const workTypeSelect = document.getElementById('workTypeSelect');
    const budgetSelect = document.getElementById('budgetSelect');
    const getRecBtn = document.getElementById('getRecommendation');
    
    if (getRecBtn) {
        getRecBtn.addEventListener('click', () => {
            const level = levelSelect.value;
            const workType = workTypeSelect.value;
            const budget = budgetSelect.value;
            
            if (!level || !workType || !budget) {
                showNotification('Пожалуйста, выберите все параметры', 'warning');
                return;
            }
            
            // Generate recommendation
            const recommendation = generateRecommendation(level, workType, budget);
            showRecommendationModal(recommendation);
        });
    }
}

/**
 * Generate personalized recommendation
 */
function generateRecommendation(level, workType, budget) {
    const recommendations = {
        beginner: {
            primary: { name: 'Lovable', icon: '💖', reason: 'Самый простой и интуитивный интерфейс для начинающих' },
            secondary: { name: 'Bolt.new', icon: '⚫', reason: 'Collaborative разработка с обучением' },
            tips: [
                'Начните с простого проекта (лендинг или TODO-приложение)',
                'Изучайте сгенерированный код — это лучший способ научиться',
                'Используйте документацию и tutorials'
            ]
        },
        intermediate: {
            primary: { name: 'Cursor', icon: '⚡', reason: 'Профессиональный AI IDE с Composer и Agent Mode' },
            secondary: { name: 'GitHub Copilot', icon: '🐙', reason: 'Проверенное качество и широкая поддержка' },
            tips: [
                'Изучите Prompt Engineering для качественных результатов',
                'Используйте Agent Mode для рутинных задач',
                'Настройте индексацию проекта'
            ]
        },
        advanced: {
            primary: { name: 'Claude Code', icon: '🧠', reason: 'Terminal-native workflow для профессионалов' },
            secondary: { name: 'Aider', icon: '🔓', reason: 'Open-source с полным контролем' },
            tips: [
                'Настройте локальные LLM для приватности',
                'Создайте собственные промпт-библиотеки',
                'Интегрируйте AI в CI/CD'
            ]
        },
        enterprise: {
            primary: { name: 'Tabnine Enterprise', icon: '🔵', reason: 'Максимальная безопасность с self-hosted' },
            secondary: { name: 'Sourcegraph Enterprise', icon: '🔍', reason: 'Лучший для больших кодовых баз' },
            tips: [
                'Начните с пилотного проекта',
                'Создайте внутренние стандарты',
                'Обучите команду разработчиков'
            ]
        }
    };
    
    const levelRec = recommendations[level] || recommendations.intermediate;
    
    return {
        level,
        workType,
        budget,
        primary: levelRec.primary,
        secondary: levelRec.secondary,
        tips: levelRec.tips
    };
}

/**
 * Show recommendation modal
 */
function showRecommendationModal(rec) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('recommendationModal');
    
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'recommendationModal';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <div class="modal-body"></div>
            </div>
        `;
        document.body.appendChild(modal);
        
        // Add modal styles
        const style = document.createElement('style');
        style.textContent = `
            .modal-overlay {
                position: fixed;
                inset: 0;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
            }
            .modal-overlay.active {
                opacity: 1;
                visibility: visible;
            }
            .modal-content {
                background: #1e1e35;
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 20px;
                padding: 40px;
                max-width: 500px;
                width: 90%;
                position: relative;
                transform: translateY(20px);
                transition: transform 0.3s ease;
            }
            .modal-overlay.active .modal-content {
                transform: translateY(0);
            }
            .modal-close {
                position: absolute;
                top: 16px;
                right: 16px;
                font-size: 1.5rem;
                color: #a1a1aa;
                background: none;
                border: none;
                cursor: pointer;
                transition: color 0.2s;
            }
            .modal-close:hover {
                color: #fff;
            }
            .modal-title {
                font-size: 1.5rem;
                margin-bottom: 24px;
                text-align: center;
            }
            .modal-rec {
                background: rgba(99, 102, 241, 0.1);
                border: 1px solid #6366f1;
                border-radius: 12px;
                padding: 20px;
                margin-bottom: 20px;
            }
            .modal-rec-header {
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 12px;
            }
            .modal-rec-icon {
                font-size: 2rem;
            }
            .modal-rec-name {
                font-size: 1.25rem;
                font-weight: 700;
            }
            .modal-rec-reason {
                color: #a1a1aa;
                font-size: 0.9rem;
            }
            .modal-tips h4 {
                margin-bottom: 12px;
                font-size: 1rem;
            }
            .modal-tips ul {
                padding-left: 20px;
            }
            .modal-tips li {
                padding: 6px 0;
                color: #a1a1aa;
                font-size: 0.9rem;
                list-style: disc;
            }
        `;
        document.head.appendChild(style);
        
        // Close modal on button click
        modal.querySelector('.modal-close').addEventListener('click', () => {
            modal.classList.remove('active');
        });
        
        // Close on backdrop click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }
    
    // Update modal content
    const body = modal.querySelector('.modal-body');
    body.innerHTML = `
        <h2 class="modal-title">Рекомендации для ${rec.level === 'beginner' ? 'начинающего' : rec.level === 'intermediate' ? 'среднего уровня' : rec.level === 'advanced' ? 'продвинутого' : 'enterprise'}</h2>
        <div class="modal-rec">
            <div class="modal-rec-header">
                <span class="modal-rec-icon">${rec.primary.icon}</span>
                <span class="modal-rec-name">${rec.primary.name}</span>
            </div>
            <p class="modal-rec-reason">${rec.primary.reason}</p>
        </div>
        <div class="modal-tips">
            <h4>💡 Советы:</h4>
            <ul>
                ${rec.tips.map(tip => `<li>${tip}</li>`).join('')}
            </ul>
        </div>
    `;
    
    // Show modal
    modal.classList.add('active');
}

/**
 * Smooth Scroll for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Tool Search Functionality
 */
function initToolSearch() {
    const searchInput = document.getElementById('toolSearch');
    const toolCards = document.querySelectorAll('.tool-card-large');
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase().trim();
            
            toolCards.forEach(card => {
                const name = card.dataset.name.toLowerCase();
                const description = card.querySelector('.tool-description')?.textContent.toLowerCase() || '';
                const features = card.querySelectorAll('.feature');
                const featuresText = Array.from(features).map(f => f.textContent.toLowerCase()).join(' ');
                
                const matches = name.includes(searchTerm) || 
                               description.includes(searchTerm) || 
                               featuresText.includes(searchTerm);
                
                if (matches || searchTerm === '') {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.3s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
}

/**
 * Interactive Checklist
 */
function initChecklist() {
    const checkboxes = document.querySelectorAll('.checklist-item input[type="checkbox"]');
    
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const label = checkbox.nextElementSibling;
            if (checkbox.checked) {
                label.style.textDecoration = 'line-through';
                label.style.color = '#10b981';
            } else {
                label.style.textDecoration = 'none';
                label.style.color = '';
            }
        });
    });
}

/**
 * Scroll Animations
 */
function initAnimations() {
    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate
    const animateElements = document.querySelectorAll(
        '.overview-card, .category-card, .tool-card, .tool-card-large, ' +
        '.stat-card, .trend-item, .rec-card, .usecase-card, .tier'
    );
    
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `all 0.5s ease ${index * 0.05}s`;
        observer.observe(el);
    });
}

/**
 * Notification System
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            bottom: 24px;
            right: 24px;
            padding: 16px 24px;
            border-radius: 12px;
            color: white;
            font-weight: 500;
            z-index: 3000;
            transform: translateY(100px);
            opacity: 0;
            transition: all 0.3s ease;
        }
        .notification.show {
            transform: translateY(0);
            opacity: 1;
        }
        .notification-info {
            background: #6366f1;
        }
        .notification-warning {
            background: #f59e0b;
        }
        .notification-success {
            background: #10b981;
        }
        .notification-error {
            background: #ef4444;
        }
    `;
    
    if (!document.querySelector('#notification-styles')) {
        style.id = 'notification-styles';
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Hide after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/**
 * Counter Animation for Stats
 */
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number, .stat-value');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = counter.textContent;
                
                // Animate if it's a number
                if (target.includes('+') || target.includes('M') || target.includes('K') || !isNaN(parseInt(target))) {
                    animateValue(counter, target);
                }
                
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

function animateValue(element, target) {
    // Extract number and suffix
    const suffix = target.replace(/[0-9]/g, '');
    const num = parseInt(target.replace(/[^0-9]/g, ''));
    
    if (isNaN(num)) return;
    
    let current = 0;
    const increment = num / 30;
    const duration = 1500;
    const stepTime = duration / 30;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= num) {
            current = num;
            clearInterval(timer);
        }
        element.textContent = Math.round(current) + suffix;
    }, stepTime);
}

// Initialize counters when DOM is loaded
document.addEventListener('DOMContentLoaded', animateCounters);

/**
 * Lazy Loading for Images
 */
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

/**
 * Copy to Clipboard Functionality
 */
function initCopyToClipboard() {
    document.querySelectorAll('[data-copy]').forEach(element => {
        element.addEventListener('click', () => {
            const text = element.dataset.copy;
            navigator.clipboard.writeText(text).then(() => {
                showNotification('Скопировано в буфер обмена!', 'success');
            }).catch(() => {
                showNotification('Ошибка копирования', 'error');
            });
        });
    });
}

/**
 * Keyboard Navigation
 */
function initKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // ESC to close modals
        if (e.key === 'Escape') {
            const modal = document.getElementById('recommendationModal');
            if (modal && modal.classList.contains('active')) {
                modal.classList.remove('active');
            }
        }
        
        // Tab navigation for accessibility
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });
    
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-nav');
    });
}

// Initialize additional features
document.addEventListener('DOMContentLoaded', () => {
    initLazyLoading();
    initCopyToClipboard();
    initKeyboardNavigation();
});
