// тип события: study, work, personal
let events = [
    {
        id: 1,
        title: 'Контрольная работа №5',
        description: 'Подготовка к контрольной, изучить практики.',
        type: 'study',
        date: '2025-12-09T18:00:00.000Z',
        important: true,
        createdAt: new Date().toISOString()
    },
    {
        id: 2,
        title: 'Рабочая смена',
        description: 'Выйти на смену в 10 утра.',
        type: 'work',
        date: '2025-12-15T10:00:00.000Z',
        important: true,
        createdAt: new Date().toISOString()
    },
    {
        id: 3,
        title: 'Покупка продуктов',
        description: 'Купить молоко, яйца и хлеб.',
        type: 'personal',
        date: '2025-12-09T18:00:00.000Z',
        important: false,
        createdAt: new Date().toISOString()
    }
];

let nextId = events.length + 1;

function getNextId() {
    return nextId++;
}

module.exports = {
    events,
    getNextId
};
