function validateRequired(fields) {
  return (req, res, next) => {
    const data = req.body || {};
    const missing = fields.filter(
      (f) => !(f in data) || String(data[f]).trim() === ''
    );

    if (missing.length > 0) {
      return res.status(400).json({
        error: 'Campos incompletos',
        detalles: `Faltan: ${missing.join(', ')}`,
      });
    }
    next();
  };
}

function validateGradeRange(req, res, next) {
  const { nota } = req.body;
  if (nota !== undefined) {
    const n = parseFloat(nota);
    if (isNaN(n) || n < 0 || n > 20) {
      return res.status(400).json({
        error: 'Nota fuera de rango',
        detalles: 'La nota debe estar entre 0.0 y 20.0',
      });
    }
    req.body.nota = n;
  }
  next();
}

module.exports = { validateRequired, validateGradeRange };
