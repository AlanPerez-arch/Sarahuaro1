const usuarioModel = require('../models/usuarioModel');

const obtenerUsuarios = (req, res) => {
    usuarioModel.traerTodos((error, datos) => {
        if (error) return res.status(500).json({ mensaje: "Error en el servidor", error });
        res.status(200).json(datos);
    });
};

const login = (req, res) => {
    const { username, password } = req.body;

    usuarioModel.buscarPorUsername(username, (err, usuario) => {
        if (err) return res.status(500).json({ mensaje: "Error interno del servidor", error: err });
        if (!usuario) return res.status(401).json({ mensaje: "El usuario no existe" });

        // Firebird suele devolver las columnas en mayúsculas por defecto.
        // Usamos una pequeña validación para no fallar.
        const dbPassword = usuario.PASSWORD_HASH || usuario.password_hash;
        const dbUsername = usuario.USERNAME || usuario.username;

        if (dbPassword === password) {
            res.status(200).json({ mensaje: `¡Bienvenido, ${dbUsername}!` });
        } else {
            res.status(401).json({ mensaje: "Contraseña incorrecta" });
        }
    });
};

const registro = (req, res) => {
    // Recibimos todos los campos del Frontend
    const { username, password, rol, cocina_id } = req.body;
    
    // Validamos: si no escriben rol, ponemos uno por defecto. 
    // Si no escriben cocina_id, lo pasamos como null.
    const rolFinal = rol ? rol : 'Administrador'; 
    const idCocinaFinal = cocina_id ? parseInt(cocina_id) : null;

    usuarioModel.buscarPorUsername(username, (err, usuarioExistente) => {
        if (err) return res.status(500).json({ mensaje: "Error interno del servidor", error: err });
        if (usuarioExistente) return res.status(400).json({ mensaje: "Este usuario ya está registrado." });

        // Mandamos los 4 campos al modelo
        usuarioModel.insertarUsuario(username, password, rolFinal, idCocinaFinal, (err, resultado) => {
            if (err) return res.status(500).json({ mensaje: "Error al guardar en BD (¿La cocina existe?)", error: err });
            res.status(201).json({ mensaje: "¡Cuenta creada con éxito!" });
        });
    });
};

// Recuerda mantener tus módulos exportados al final: module.exports = { obtenerUsuarios, login, registro };

module.exports = {
    obtenerUsuarios,
    login,
    registro
};