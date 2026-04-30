const Firebird = require('node-firebird');

// AQUÍ PON TUS DATOS REALES (Los que ya tenías)
const options = {
    host: '192.168.1.66',
    port: 3050,
    database: '/var/firebird/data/sarahuaro.fdb', 
    user: 'SYSDBA',
    password: 'cesarpop12', // <-- No olvides poner tu contraseña real aquí
    lowercase_keys: false,
    role: null,
    pageSize: 4096
};

// NUEVA FUNCIÓN: Solo para probar si la puerta de la base de datos está abierta
const probarConexion = () => {
    Firebird.attach(options, (err, db) => {
        if (err) {
            console.error('❌ Error al conectar a Firebird:', err.message);
        } else {
            console.log('✅ ¡Conexión a Firebird exitosa! 🚀');
            db.detach(); // Nos desconectamos rápido porque solo era una prueba
        }
    });
};

// Tu función envoltorio normal (actualizada para aceptar los parámetros de ? que pusimos en los INSERT)
const query = (sql, params, callback) => {
    Firebird.attach(options, (err, db) => {
        if (err) {
            return callback(err, null);
        }
        db.query(sql, params, (err, result) => {
            db.detach(); 
            callback(err, result);
        });
    });
};

module.exports = { 
    query, 
    probarConexion // Exportamos la nueva función
};