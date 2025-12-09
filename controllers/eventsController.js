const { events, getNextId } = require('../data/events');

// GET /api/events
// query-параметры: search, type, important, limit
function getEvents(req, res) {
    const { search, type, important, limit } = req.query;
    let result = [...events];

    if (search) {
        const s = search.toLowerCase();
        result = result.filter(
            (e) =>
                e.title.toLowerCase().includes(s) ||
                e.description.toLowerCase().includes(s)
        );
    }

    if (type) {
        result = result.filter((e) => e.type === type);
    }

    if (important === 'true') {
        result = result.filter((e) => e.important === true);
    }

    if (limit && !Number.isNaN(Number(limit))) {
        result = result.slice(0, Number(limit));
    }

    res.json(result);
}

// GET /api/events/:id
function getEventById(req, res) {
    const id = Number(req.params.id);
    const event = events.find((e) => e.id === id);

    if (!event) {
        return res.status(404).json({ message: 'Событие не найдено' });
    }

    res.json(event);
}

// POST /api/events
function createEvent(req, res) {
    const { title, description, type = 'personal', date, important = false } = req.body;

    const newEvent = {
        id: getNextId(),
        title: title.trim(),
        description: description.trim(),
        type,
        date: date ? new Date(date).toISOString() : null,
        important: Boolean(important),
        createdAt: new Date().toISOString()
    };

    events.push(newEvent);
    res.status(201).json(newEvent);
}

// PUT /api/events/:id
function updateEvent(req, res) {
    const id = Number(req.params.id);
    const event = events.find((e) => e.id === id);

    if (!event) {
        return res.status(404).json({ message: 'Событие не найдено' });
    }

    const { title, description, type, date, important } = req.body;

    if (title !== undefined) event.title = title.trim();
    if (description !== undefined) event.description = description.trim();
    if (type !== undefined) event.type = type;
    if (date !== undefined) event.date = date ? new Date(date).toISOString() : null;
    if (important !== undefined) event.important = Boolean(important);

    res.json(event);
}

// DELETE /api/events/:id
function deleteEvent(req, res) {
    const id = Number(req.params.id);
    const index = events.findIndex((e) => e.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Событие не найдено' });
    }

    const deleted = events.splice(index, 1)[0];
    res.json({ message: 'Событие удалено', deleted });
}

module.exports = {
    getEvents,
    getEventById,
    createEvent,
    updateEvent,
    deleteEvent
};
