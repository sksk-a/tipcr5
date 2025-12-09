module.exports = function validateEvent(req, res, next) {
    const { title, description, type, date } = req.body;

    if (!title || typeof title !== 'string' || title.trim().length < 2) {
        return res.status(400).json({ message: 'Поле "title" обязательно и должно быть строкой длиной от 2 символов.' });
    }

    if (!description || typeof description !== 'string' || description.trim().length < 5) {
        return res.status(400).json({ message: 'Поле "description" обязательно и должно быть строкой длиной от 5 символов.' });
    }

    if (type && !['study', 'work', 'personal'].includes(type)) {
        return res.status(400).json({ message: 'Поле "type" должно быть одним из: study, work, personal.' });
    }

    if (date && Number.isNaN(Date.parse(date))) {
        return res.status(400).json({ message: 'Поле "date" должно быть корректной датой.' });
    }

    next();
};