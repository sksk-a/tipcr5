module.exports = function logger(req, res, next) {
    const time = new Date().toISOString();
    console.log(`[${time}] ${req.method} ${req.url} | query:`, req.query);
    next();
};
