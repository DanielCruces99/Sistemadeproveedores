const express = require('express');
const bodyParser = require('body-parser');
const db = require('./db');

const app = express();
const PORT = 3000;

// Middlewares:
app.use(bodyParser.json()); //json -> Arreglo de objetos
app.use(bodyParser.urlencoded({ extended: true })); //Solicitud URL
app.use(express.static('public')); //Invocacion de la página. Esto hace que todo lo que esta en mi carpeta public se muestre como interfaz

//APIREST Método Crear:
app.post('/api/proveedores',(req,res)=>{
    const {nombre, RUC, direccion, correo, telefono} = req.body; //Obtenemos datos de la solicitud. Capturar datos.
    const sql = `INSERT INTO proveedores (nombre, RUC, direccion, correo, telefono) VALUES (?,?,?,?,?)`; //Insertamos los parámetros
    //INSERT INTO peticion SQL.
    db.query(sql,[nombre, RUC, direccion, correo, telefono], (error, results)=>{//Consultamos a la base de datos
        if(error){
            return res.status(500).json({error:'Error al insertar un proveedor'});
        }
        res.status(201).json({id:results.insertId, nombre, RUC, direccion, correo, telefono})
    }) 
})

app.get('/api/proveedores', (req, res) => {
    const sql = "SELECT * FROM proveedores";

    db.query(sql, (err, results) => {
        if (err) {
            console.error("Error al consultar proveedores:", err);
            return res.status(500).json({ 
                mensaje: "Error en la consulta a la base de datos" 
            });
        }

        res.status(200).json(results);
    });
});

// ==========================================
// READ – Obtener 1 proveedor por ID
// ==========================================
app.get('/api/proveedores/:id', (req, res) => {
    const { id } = req.params;
    const sql = "SELECT * FROM proveedores WHERE id = ?";

    db.query(sql, [id], (err, results) => {
        if (err) return res.status(500).json({ error: "Error en la base de datos" });

        if (results.length === 0) {
            return res.status(404).json({ mensaje: "Proveedor no encontrado" });
        }

        res.json(results[0]);
    });
});


// ==========================================
// UPDATE – Actualizar proveedor
// ==========================================
app.put('/api/proveedores/:id', (req, res) => {
    const { id } = req.params;
    const { nombre, RUC, direccion, correo, telefono } = req.body;

    const sql = `
        UPDATE proveedores 
        SET nombre = ?, RUC = ?, direccion = ?, correo = ?, telefono = ?
        WHERE id = ?
    `;

    db.query(sql, [nombre, RUC, direccion, correo, telefono, id], (err, result) => {
        if (err) return res.status(500).json({ error: "Error al actualizar proveedor" });

        res.json({ mensaje: "Proveedor actualizado correctamente" });
    });
});


// ==========================================
// DELETE – Eliminar proveedor
// ==========================================
app.delete('/api/proveedores/:id', (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM proveedores WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ error: "Error al eliminar proveedor" });

        res.json({ mensaje: "Proveedor eliminado correctamente" });
    });
});


//Método listen:
app.listen(PORT,()=>{
    console.log('¡Servidor ejecutándose con éxito!');
})