const mysql = require('mysql2')

const conexion = mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: '123456',
    database: 'db_proveedores'   
})

conexion.connect(error=>{
    if(error){
        console.log('Error de conexión', error)
        return;
    }
    console.log('¡Conexión establecida!')    
})

module.exports = conexion;