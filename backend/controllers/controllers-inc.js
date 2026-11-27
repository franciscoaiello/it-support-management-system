const connection = require(`../connection`);

const obtenerInc = (req,res) => {
    const estado = req.query.estado;
    const prioridad = req.query.prioridad;
    const categoria = req.query.categoria;
    const sucursalId = req.query.sucursal_id;
    const localidad = req.query.localidad;
    const fechaDesde = req.query.fecha_desde;
    const fechaHasta = req.query.fecha_hasta;

    let query = `
            SELECT *
            FROM incidentes
            JOIN sucursales
            ON sucursales.id = incidentes.sucursal_id`;

    const condiciones = [];
    const valores = [];

    if(localidad !== undefined){
        condiciones.push(`incidentes.localidad = ?`);
        valores.push(localidad);
    }
    if(fechaDesde !== undefined){
        condiciones.push(`incidentes.fecha_creacion >= ?`);
        valores.push(fechaDesde);
    }
    if(fechaHasta !== undefined){
        condiciones.push(`incidentes.fecha_creacion <= ?`);
        valores.push(fechaHasta);
    }
    if(estado !== undefined){
        condiciones.push(`incidentes.estado = ?`);
        valores.push(estado);
    }
    if(prioridad !== undefined){
        condiciones.push(`incidentes.prioridad = ?`);
        valores.push(prioridad);
    }
    if(categoria !== undefined){
        condiciones.push(`incidentes.categoria = ?`);
        valores.push(categoria);
    }
    if(sucursalId !== undefined){
        condiciones.push(`incidentes.sucursal_id = ?`);
        valores.push(sucursalId);
    }
    if(condiciones.length > 0){
        query += ` WHERE ${condiciones.join(' AND ' )}`;
    }

    query += ` ORDER BY sucursales.id`;

    console.log(valores);
    console.log(condiciones);

    connection.query(
        query,
        valores,
        (error, resultados) => {
            console.log(error);
            if(error){
                res.status(500).json({mensaje: 'Error al cargar registros.'});
                return;
            }else if(resultados.length === 0){
                res.status(200).json({mensaje: 'Sin registros para cargar.'});
                return;
            }else{
                const incSuc = [];

                resultados.forEach(resultado => {                    
                    const Suc = {
                        id: resultado.id,
                        nombre: resultado.nombre,
                        incidentes: []
                    }

                    const Inc = {
                        titulo: resultado.titulo,
                        categoria: resultado.categoria,
                        prioridad: resultado.prioridad,
                        estado: resultado.estado,
                        fecha_creacion: resultado.fecha_creacion
                    }

                    const nuevaSuc = incSuc.find(sucursal => { return sucursal.id === resultado.id});

                    if(nuevaSuc){
                        nuevaSuc.incidentes.push(Inc);
                    }else{
                        Suc.incidentes.push(Inc);
                        incSuc.push(Suc);
                    }

                })
                res.json(incSuc);
            }
        }
    );

    /*
    if(estado != undefined){
        query += ` WHERE incidentes.estado = ?`;
        valores.push(estado);
    }

    query += ` ORDER BY sucursales.id`;
    console.log(query);
    console.log(valores);

    connection.query(
        query,
        [valores],
        (error, resultados) => {

            if(error){
                res.status(500).json({mensaje: 'Error al cargar registros.'});
                return;
            }else if(resultados.length === 0){
                res.status(200).json({mensaje: 'Sin registros para cargar.'});
                return;
            }else{
                const incSuc = [];

                resultados.forEach(resultado => {                    
                    const Suc = {
                        id: resultado.id,
                        nombre: resultado.nombre,
                        incidentes: []
                    }

                    const Inc = {
                        titulo: resultado.titulo,
                        categoria: resultado.categoria,
                        prioridad: resultado.prioridad,
                        estado: resultado.estado,
                        fecha_creacion: resultado.fecha_creacion
                    }

                    const nuevaSuc = incSuc.find(sucursal => { return sucursal.id === resultado.id});

                    if(nuevaSuc){
                        nuevaSuc.incidentes.push(Inc);
                    }else{
                        Suc.incidentes.push(Inc);
                        incSuc.push(Suc);
                    }

                })
                res.json(incSuc);
            }
        }
    );

    */
};

const obtenerIncId = (req, res) => {
    const id = req.params.id;

    connection.query(
        `SELECT * FROM incidentes WHERE id = ?`,
        [id],
        (error, resultados) => {
            if(error){
                res.status(500).json({mensaje: 'Error al obtener registro.'});
                return;
            }else if(resultados.length === 0){
                res.statsu(404).json({mensaje: 'Sin registros para cargar.'});
                return;
            }else{
                res.status(200).json(resultados);
            }
        }
    )
};

const eliminarIncId = (req, res) => {
    const id = req.params.id;

    connection.query(
        `DELETE FROM incidentes WHERE id = ?`,
        [id],
        (error, resultados) => {
            if(error){
                res.status(500).json({mensaje: 'Error al eliminar registros.'});
                return;
            }else if(resultados.affectedRows === 0){
                res.status(404).json({mensaje: 'Sin registros para eliminar.'});
                return;
            }else{
                res.status(200).json({mensaje: 'Registro eliminado con exito.'});
            }
        }
    );
};

const patchIncId = (req, res) => {
    const id = req.params.id;
    const titulo = req.body.titulo;
    const categoria = req.body.categoria;
    const prioridad = req.body.prioridad;
    const estado = req.body.estado;
    const sucursalId = req.body.sucursal_id;

    const campos = [];
    const valores = [];

    if(titulo !== undefined){
        campos.push('titulo = ?');
        valores.push(titulo);
    };if(categoria !== undefined){
         campos.push('categoria = ?');
        valores.push(categoria);
    };if(prioridad !== undefined){
         campos.push('prioridad = ?');
        valores.push(prioridad);
    };if(estado !== undefined){
         campos.push('estado = ?');
        valores.push(estado);
    };if(sucursalId !== undefined){
         campos.push('sucursal_id = ?');
        valores.push(sucursalId);
    };if(campos.length === 0){
        res.status(400).json({mensaje: 'Sin datos para modificar.'});
        return;
    };

    const setCampos = campos.join(', ');
    valores.push(id);

    connection.query(
        `UPDATE incidentes SET ${setCampos} WHERE id = ?`,
        valores,
        (error, resultados) => {
            if(error){
                res.status(500).json({mensaje: 'Error al editar registros.'});
                console.log(error);
                return;
            }else if(resultados.affectedRows === 0){
                res.status(404).json({mensaje: 'Sin registros para modificar'});
                return;
            }else{
                res.status(200).json({mensaje: 'Registros modificados.'})
            }
        }
    )
};

const postInc = (req, res) => {
    const titulo = req.body.titulo;
    const categoria = req.body.categoria;
    const prioridad = req.body.prioridad;
    const estado = req.body.estado;
    const sucursal_id = req.body.sucursal_id;

    if(titulo === undefined){
        res.status(400).json({mensaje: 'El campo TITULO debe ser completado.'});
        return;
    };
    if(categoria === undefined){
        res.status(400).json({mensaje: 'El campo CATEGORIA debe ser completado.'});
        return;
    };
    if(prioridad === undefined){
        res.status(400).json({mensaje: 'El campo PRIORIDAD debe ser completado.'});
        return;
    };
    if(estado === undefined){
        res.status(400).json({mensaje: 'El campo ESTADO debe ser completado.'});
        return;
    };
    if(sucursal_id === undefined){
        res.status(400).json({mensaje: 'El campo SUCURSAL_ID debe ser completado.'});
        return;
    };

    connection.query(
        `INSERT INTO incidentes (titulo, categoria, prioridad, estado, sucursal_id) VALUES (?, ?, ?, ?, ?)`,
        [titulo, categoria, prioridad, estado, sucursal_id],
        (error, resultados) => {
            if(error){
                res.status(500).json({mensaje: 'Error al crear incidente.'});
                return;
            }else{
                res.status(201).json({mensaje: 'Incidente generado con exito.', insertId: resultados.insertId})
            }
        }
    );
};

module.exports = {
    obtenerInc,
    obtenerIncId,
    eliminarIncId,
    patchIncId,
    postInc
};