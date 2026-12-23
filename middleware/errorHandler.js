const errorHandler = (err, req, res, next) => {
    console.error(err.stack);

    const statusCode = err.status || err.statusCode || 500;

    res.status(statusCode).json({
        error: statusCode === 400
            ? 'Bad Request'
            : 'Internal Server Error',
        message: err.message || 'Something went wrong'
    });
};

module.exports = errorHandler;
