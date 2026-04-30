const db = require('../config/database');

const traerTodos = (callback) => {
    db.query('SELECT * FROM Usuario', (err, result) => {
        if (err) return callback(err, null);
        callback(null, result);
    });
};

// Cambiamos buscarPorEmail a buscarPorUsername
const buscarPorUsername = (username, callback) => {
    const sql = 'SELECT * FROM Usuario WHERE username = ?';
    
    db.query(sql, [username], (err, result) => {
        if (err) return callback(err, null);
        
        if (result.length > 0) {
            callback(null, result[0]);
        } else {
            callback(null, null);
        }
    });
};

// Actualizamos el INSERT para aceptar cocina_id
const insertarUsuario = (username, password_hash, rol, cocina_id, callback) => {
    const sql = 'INSERT INTO Usuario (username, password_hash, rol, cocina_id) VALUES (?, ?, ?, ?)';
    
    db.query(sql, [username, password_hash, rol, cocina_id], (err, result) => {
        if (err) return callback(err, null);
        callback(null, result);
    });
};

module.exports = {
    traerTodos,
    buscarPorUsername,
    insertarUsuario // Asegúrate de exportarlo
};