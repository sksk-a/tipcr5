const express = require('express');
const path = require('path');

const logger = require('./middleware/logger');
const eventsRoutes = require('./routes/eventsRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/events', eventsRoutes);

app.use('/api', (req, res) => {
    res.status(404).json({ message: 'API route not found' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
