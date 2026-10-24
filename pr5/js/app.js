// ФУНКЦИЯ 1: Вывод услуг на страницу
function renderServices(servicesToRender) {
    const container = document.getElementById('services-container');
    
    if (!container) return; // Если элемента нет, выходим
    
    // Очищаем контейнер
    container.innerHTML = '';
    
    // Если ничего не найдено
    if (servicesToRender.length === 0) {
        container.innerHTML = '<p class="text-center text-muted py-5">Услуги не найдены</p>';
        return;
    }
    
    // Создаём карточки
    servicesToRender.forEach(service => {
        const card = document.createElement('article');
        card.className = 'card catalog-card h-100';
        card.innerHTML = `
            <div class="card-body d-flex flex-column">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <span class="badge" style="background-color: #F1F5F9; color: #F97316;">${service.category}</span>
                    <small class="text-muted">${service.duration}</small>
                </div>
                <h3 class="card-title h5 fw-bold">${service.title}</h3>
                <p class="card-text flex-grow-1">${service.description}</p>
            </div>
            <div class="card-footer bg-white border-top">
                <div class="d-flex justify-content-between align-items-center">
                    <div>
                        <p class="text-uppercase small text-muted mb-1" style="font-size: 0.7rem;">ОРИЕНТИРОВОЧНАЯ ЦЕНА</p>
                        <p class="fw-bold mb-0 fs-5"><strong>${service.price}</strong></p>
                    </div>
                    <a href="booking.html" class="btn btn-primary">Забронировать</a>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// ФУНКЦИЯ 2: Поиск по названию и описанию
function filterBySearch(services, searchText) {
    const search = searchText.toLowerCase().trim();
    
    if (!search) return services; // Если поиск пустой, возвращаем всё
    
    return services.filter(service => 
        service.title.toLowerCase().includes(search) ||
        service.description.toLowerCase().includes(search) ||
        service.category.toLowerCase().includes(search)
    );
}

// ФУНКЦИЯ 3: Фильтрация по категории
function filterByCategory(services, category) {
    if (category === 'all' || !category) return services;
    
    return services.filter(service => service.category === category);
}

// ФУНКЦИЯ 4: Сортировка
function sortServices(services, sortBy) {
    const sorted = [...services]; // Копия массива, чтобы не мутировать оригинал
    
    switch(sortBy) {
        case 'price-asc':
            // Сортировка по минимальной цене (возрастание)
            sorted.sort((a, b) => {
                const priceA = parseInt(a.price.match(/\d+/)[0]);
                const priceB = parseInt(b.price.match(/\d+/)[0]);
                return priceA - priceB;
            });
            break;
        case 'price-desc':
            // Сортировка по минимальной цене (убывание)
            sorted.sort((a, b) => {
                const priceA = parseInt(a.price.match(/\d+/)[0]);
                const priceB = parseInt(b.price.match(/\d+/)[0]);
                return priceB - priceA;
            });
            break;
        case 'duration':
            // Сортировка по длительности
            sorted.sort((a, b) => {
                const durA = parseFloat(a.duration);
                const durB = parseFloat(b.duration);
                return durA - durB;
            });
            break;
        default:
            // По популярности (по id)
            sorted.sort((a, b) => a.id - b.id);
    }
    
    return sorted;
}

// ГЛАВНАЯ ФУНКЦИЯ: Обновление списка
function updateServicesList() {
    const searchText = document.getElementById('service-search')?.value || '';
    const category = document.getElementById('category-filter')?.value || 'all';
    const sortBy = document.getElementById('sort')?.value || 'popular';
    
    // Применяем все фильтры по очереди
    let filtered = filterBySearch(services, searchText);
    filtered = filterByCategory(filtered, category);
    filtered = sortServices(filtered, sortBy);
    
    // Выводим результат
    renderServices(filtered);
}

// ПОДКЛЮЧЕНИЕ ОБРАБОТЧИКОВ СОБЫТИЙ
document.addEventListener('DOMContentLoaded', function() {
    // Первоначальный вывод всех услуг
    renderServices(services);
    
    // Поиск при вводе текста
    const searchInput = document.getElementById('service-search');
    if (searchInput) {
        searchInput.addEventListener('input', updateServicesList);
    }
    
    // Фильтр по категории
    const categoryFilter = document.getElementById('category-filter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', updateServicesList);
    }
    
    // Сортировка
    const sortSelect = document.getElementById('sort');
    if (sortSelect) {
        sortSelect.addEventListener('change', updateServicesList);
    }
});
