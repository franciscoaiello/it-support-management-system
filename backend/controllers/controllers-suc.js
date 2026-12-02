const connection = require('../connection');

//Funciones para obtener sucursales, eliminarlas, crearlas y modificarlas.

const obtenerSuc = (req,res) => {
    connection.query(
        `SELECT * FROM sucursales`,
        (error, resultados) => {
            if(error){
                res.status(500).json({mensaje: 'Error al encontrar registros.'});
                return;
            }else if(resultados.length === 0){
                res.status(200).json({mensaje: 'Sin registros para cargar.'});
                return;
            }else{
                res.status(201).json({mensaje: 'Registros cargados con exito.', resultados});
            }
        }
    );
};

const obtenerSucId = (req, res) => {
    const id = req.params.id;

    connection.query(
        `SELECT *FROM sucursales WHERE id = ?`,
        [id],
        (error, resultados) => {
            if(error){
                res.status(500).json({mensaje: 'Error al cargar sucursal.'});
                return;
            }else if(resultados.length === 0){
                res.status(201).json({mensaje: 'Sucursal inexistente.'});
                return;
            }else{
                res.status(200).json(resultados)
            }
        }
    );
};

const postSuc = (req, res) => {
    const nombre = req.body.nombre;
    const localidad = req.body.localidad;
    const provincia = req.body.provincia;
    const activa = req.body.activa;

    const campos = [];
    const valores = [];

    if(nombre === undefined){
        res.status(400).json({mensaje: 'El campo NOMBRE debe ser completado.'});
        return;
    };
    if(localidad === undefined){
        res.status(400).json({mensaje: 'El campo LOCALIDAD debe ser completado.'});
        return;
    };
    if(provincia === undefined){
        res.status(400).json({mensaje: 'El campo PROVINCIA debe ser completado.'});
        return;
    };
    if(activa === undefined){
        res.status(400).json({mensaje: 'El campo ACTIVA debe ser compleatdo.'});
        return;
    };

    connection.query(
        `INSERT INTO sucursales (nombre, localidad, provincia, activa) VALUES (?, ?, ?, ?)`,
        [nombre, localidad, provincia, activa],
        (error, resultados) => {
            if(error){
                res.status(500).json({mensaje: 'Error al crear sucursal.'});
            }else if(resultados.length === 0){
                res.status(400).json({mensaje: 'Sin datos para generar.'});
            }else{
                res.status(201).json({mensaje: 'Sucursal generada.', resultados});
            }
        }
    );
};

const patchSuc = (req,res) => {
    const id= req.params.id;
    const nombre = req.body.nombre;
    const localidad = req.body.localidad;
    const provincia = req.body.provincia;
    const activa = req.body.activa;
    
    const campos = [];
    const valores = [];

    if(nombre !== undefined){
        campos.push('nombre = ?');
        valores.push(nombre);
    }
    if(localidad !== undefined){
        campos.push('localidad = ?');
        valores.push(localidad);
    }
    if(provincia !== undefined){
        campos.push('provincia = ?');
        valores.push(provincia);
    }
    if(activa !== undefined){
        campos.push('activa = ?');
        valores.push(activa);
    }
    if(campos.length === 0){
        res.status(500).json({mensaje: 'Sin campos para modificar.'})
    }
    
    const setCampos = campos.join(', ');
    valores.push(id);

    connection.query(
        `UPDATE sucursales SET ${setCampos} WHERE id = ?`,
        valores,
        (error, resultados) => {
            if(error){
                res.status(500).json({mensaje: 'Error al actualizar sucursal.'});
                return;
            }else if(resultados.affectedRows === 0){
                res.status(404).json({mensaje: 'Sin registros para modificar.'});
                return;
            }else{
                res.status(200).json({mensaje: 'Sucursal actualizada.', resultados});
            }
        }
    );
}; 

const eliminarSuc = (req, res) => {
    const id = req.params.id;

    connection.query(
        `DELETE sucursal WHERE id = ?`,
        [id],
        (error, resultados) => {
            if(error){
                res.status(500).json({mensaje: 'Error al eliminar registro.'});
            }else if(resultados.affectedRows === 0){
                res.status(404).json({mensaje: 'Sin registros para eliminar.'});
            }else{
                res.status(200).json({mensaje: 'Sucursal eliminada.'});
            }
        }
    );
};

const sucursalIncId = (req, res) => {
    const id = req.params.id;

    connection.query(
        `SELECT * FROM incidentes JOIN sucursales ON sucursales.id = incidentes.sucursal_id WHERE incidentes.sucursal_id = ?`,
        [id],
        (error, resultados) => {
            if(error){
                res.status(500).json({mensaje: "Error al cargar registros"});
            }else if(resultados.length === 0){
                res.status(404).json({mensaje: 'Sucursal sin registros.'});
            }else{//Trae cada sucursal una vez, con todos sus incidentes agrupados por sucursal.
                const incSuc = {
                    id: resultados[0].id,
                    nombre: resultados[0].nombre,
                    incidentes: []
                };

                resultados.forEach(resultado => {
                  const Inc = {
                        titulo: resultado.titulo,
                        categoria: resultado.categoria,
                        prioridad: resultado.prioridad,
                        estado: resultado.estado,
                        fecha_creacion: resultado.fecha_creacion
                    }

                    incSuc.incidentes.push(Inc);

                })
                res.json(incSuc);
            }
        }
    );
};

module.exports = {
    obtenerSuc,
    obtenerSucId,
    postSuc,
    patchSuc,
    eliminarSuc,
    sucursalIncId
};