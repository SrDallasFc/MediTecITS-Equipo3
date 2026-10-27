const obtenerEvaluacion = (req, res) => {
    const pacienteId = req.params.id;

    res.json({ mensaje: `Obteniendo evaluación para el paciente con ID: ${pacienteId}` });
};

const guardarEvaluacion = (req, res) => {
    const { peso, estaura } = req.body;

    res.status(200).json({ mensaje: 'Evaluación guardada exitosamente'});
};

//hola

module.exports = {
    obtenerEvaluacion,
    guardarEvaluacion
};