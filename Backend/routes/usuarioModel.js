// Importamos tu conexión a Firebird
const db = require('../config/database');

const traerTodos = (callback) => {
    // Usamos la conexión para hacer una consulta SQL real
    db.query('SELECT * FROM USUARIOS', (err, result) => {
        if (err) {
            return callback(err, null);
        }
        callback(null, result);
    });
};

module.exports = {
    traerTodos
};