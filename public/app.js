const API_URL = '/api/events';

const eventsList = document.getElementById('eventsList');
const filterForm = document.getElementById('filterForm');
const addForm = document.getElementById('addForm');
const searchInput = document.getElementById('searchInput');
const typeSelect = document.getElementById('typeSelect');
const importantOnly = document.getElementById('importantOnly');

const titleInput = document.getElementById('titleInput');
const descriptionInput = document.getElementById('descriptionInput');
const typeInput = document.getElementById('typeInput');
const dateInput = document.getElementById('dateInput');
const importantInput = document.getElementById('importantInput');
const formError = document.getElementById('formError');

async function loadEvents() {
    const params = new URLSearchParams();

    if (searchInput.value.trim()) {
        params.append('search', searchInput.value.trim());
    }
    if (typeSelect.value) {
        params.append('type', typeSelect.value);
    }
    if (importantOnly.checked) {
        params.append('important', 'true');
    }

    const res = await fetch(`${API_URL}?${params.toString()}`);
    const data = await res.json();

    renderEvents(data);
}

function renderEvents(events) {
    eventsList.innerHTML = '';

    if (!events.length) {
        eventsList.innerHTML = '<p>Событий нет.</p>';
        return;
    }

    events.forEach((event) => {
        const card = document.createElement('div');
        card.className = 'events-card';

        const main = document.createElement('div');
        main.className = 'events-card-main';

        const title = document.createElement('div');
        title.className = 'events-card-title';
        title.textContent = event.title;

        const desc = document.createElement('div');
        desc.textContent = event.description;

        const meta = document.createElement('div');
        meta.className = 'events-card-meta';

        const date = event.date ? new Date(event.date).toLocaleString() : 'без даты';
        const createdAt = event.createdAt ? new Date(event.createdAt).toLocaleString() : '';

        meta.textContent = `Тип: ${event.type || 'не указан'} | Дата: ${date} | Создано: ${createdAt}`;

        const badges = document.createElement('div');
        if (event.important) {
            const badgeImportant = document.createElement('span');
            badgeImportant.className = 'badge badge-important';
            badgeImportant.textContent = 'Важно';
            badges.appendChild(badgeImportant);
        }

        main.appendChild(title);
        main.appendChild(desc);
        main.appendChild(meta);
        main.appendChild(badges);

        const actions = document.createElement('div');
        actions.className = 'events-card-actions';

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Удалить';
        deleteBtn.onclick = () => deleteEvent(event.id);

        actions.appendChild(deleteBtn);

        card.appendChild(main);
        card.appendChild(actions);

        eventsList.appendChild(card);
    });
}

async function deleteEvent(id) {
    if (!confirm('Удалить это событие?')) return;

    const res = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });

    if (res.ok) {
        await loadEvents();
    }
}

// обработка фильтра
filterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    loadEvents();
});

// обработка добавления
addForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    formError.textContent = '';

    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();
    const type = typeInput.value;
    const date = dateInput.value ? new Date(dateInput.value).toISOString() : null;
    const important = importantInput.checked;

    const body = { title, description, type, date, important };

    const res = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });

    if (!res.ok) {
        const errorData = await res.json();
        formError.textContent = errorData.message || 'Ошибка при создании события';
        return;
    }

    titleInput.value = '';
    descriptionInput.value = '';
    dateInput.value = '';
    importantInput.checked = false;

    await loadEvents();
});

// первая загрузка
loadEvents();
