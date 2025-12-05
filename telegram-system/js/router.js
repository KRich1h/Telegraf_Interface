// Router для навигации между страницами
const Router = {
    currentPage: null,
    
    routes: {
        'dashboard': 'pages/dashboard.html',
        'journals': 'pages/journals.html',
        'administration': 'pages/administration.html',
        'reports': 'pages/reports.html',
        'templates': 'pages/templates.html',
        'nsi': 'pages/nsi.html',
        'create-telegram': 'pages/telegram-create.html'
    },
    
    init: function() {
        // Загружаем начальную страницу
        this.loadPage('dashboard');
        
        // Обработка кликов по меню
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('menu-item')) {
                e.preventDefault();
                const page = e.target.dataset.page;
                if (page) {
                    this.navigate(page);
                }
            }
            
            if (e.target.classList.contains('action-btn')) {
                const action = e.target.dataset.action;
                if (action === 'create') {
                    this.navigate('create-telegram');
                }
            }
        });
        
        // Обработка истории браузера
        window.addEventListener('popstate', (e) => {
            const page = e.state ? e.state.page : 'dashboard';
            this.loadPage(page, false);
        });
    },
    
    navigate: function(page, pushState = true) {
        if (this.routes[page]) {
            this.loadPage(page);
            
            if (pushState) {
                history.pushState({ page: page }, '', `#${page}`);
            }
            
            // Обновляем активное меню
            document.querySelectorAll('.menu-item').forEach(item => {
                item.classList.remove('active');
                if (item.dataset.page === page) {
                    item.classList.add('active');
                }
            });
        }
    },
    
    loadPage: function(page, loadContent = true) {
        const url = this.routes[page];
        if (!url) return;
        
        this.currentPage = page;
        
        // Загружаем страницу
        if (loadContent) {
            fetch(url)
                .then(response => {
                    if (!response.ok) throw new Error('Страница не найдена');
                    return response.text();
                })
                .then(html => {
                    document.getElementById('app').innerHTML = html;
                    
                    // Инициализируем компоненты на новой странице
                    this.initPageComponents();
                    
                    // Прокручиваем наверх
                    window.scrollTo(0, 0);
                })
                .catch(error => {
                    console.error('Ошибка загрузки страницы:', error);
                    this.loadPage('dashboard');
                });
        }
    },
    
    initPageComponents: function() {
        // Инициализация вкладок
        const tabs = document.querySelectorAll('.tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const tabId = this.dataset.tab;
                if (tabId) {
                    // Удаляем активный класс у всех вкладок
                    tabs.forEach(t => t.classList.remove('active'));
                    // Добавляем активный класс текущей вкладке
                    this.classList.add('active');
                    
                    // Переключаем контент вкладок
                    document.querySelectorAll('.tab-content').forEach(content => {
                        content.style.display = content.id === `tab-${tabId}` ? 'block' : 'none';
                    });
                }
            });
        });
        
        // Инициализация поиска
        const searchInput = document.querySelector('.search-input');
        if (searchInput) {
            searchInput.addEventListener('input', function() {
                const searchTerm = this.value.toLowerCase();
                const tableRows = document.querySelectorAll('.journal-table tbody tr');
                
                tableRows.forEach(row => {
                    const text = row.textContent.toLowerCase();
                    row.style.display = text.includes(searchTerm) ? '' : 'none';
                });
            });
        }
    }
};

// Инициализация роутера при загрузке страницы
document.addEventListener('DOMContentLoaded', () => Router.init());