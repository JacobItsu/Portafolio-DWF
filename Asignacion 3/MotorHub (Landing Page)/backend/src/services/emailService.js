const nodemailer = require('nodemailer');

let transporterReady = false;

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

transporter.verify((error) => {
  if (error) {
    transporterReady = false;
    console.error('Error SMTP:', error.message);
    console.error('Verifica que GMAIL_USER y GMAIL_PASS en .env sean correctos.');
  } else {
    transporterReady = true;
    console.log('Servidor SMTP listo para enviar correos.');
  }
});

const emailService = {
  async sendStudentReport(to, studentData) {
    if (!transporterReady) {
      throw new Error('El servidor SMTP no esta configurado correctamente. Revisa las credenciales en .env');
    }

    const { nombre, notas, promedio, mejoras } = studentData;

    const materiasLabels = {
      desarrollo_web: 'Desarrollo Web Frontend',
      poo: 'Programacion Orientada a Objetos',
      base_datos: 'Base de Datos',
    };

    let notasHtml = '';
    for (const [key, label] of Object.entries(materiasLabels)) {
      const nota = notas[key] || 0;
      const color = nota >= 10 ? '#38a169' : '#c53030';
      notasHtml += `
        <tr>
          <td style="padding:10px;border-bottom:1px solid #e2e8f0;font-weight:500;">${label}</td>
          <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:center;font-weight:700;color:${color};">${nota}</td>
        </tr>`;
    }

    let mejorasHtml = '';
    if (mejoras && mejoras.length > 0) {
      mejorasHtml = `
        <h3 style="color:#1a365d;margin-top:24px;margin-bottom:12px;">Aspectos a Mejorar</h3>
        <table style="width:100%;border-collapse:collapse;">
          <tr>
            <th style="padding:10px;background:#1a365d;color:#fff;text-align:left;">Aspecto</th>
            <th style="padding:10px;background:#1a365d;color:#fff;text-align:left;">Descripcion</th>
          </tr>
          ${mejoras
            .map(
              (m) => `
            <tr>
              <td style="padding:10px;border-bottom:1px solid #e2e8f0;font-weight:500;">${m.aspecto}</td>
              <td style="padding:10px;border-bottom:1px solid #e2e8f0;">${m.descripcion}</td>
            </tr>`
            )
            .join('')}
        </table>`;
    }

    const colorPromedio = promedio >= 10 ? '#38a169' : '#c53030';
    const estado = promedio >= 10 ? 'Aprobado' : 'Reprobado';

    const html = `
      <div style="font-family:'Segoe UI',sans-serif;max-width:600px;margin:0 auto;">
        <div style="background:linear-gradient(135deg,#1a365d,#2b6cb0);padding:30px;text-align:center;">
          <h1 style="color:#fff;margin:0;font-size:1.5rem;">ITSU</h1>
          <p style="color:rgba(255,255,255,0.85);margin:4px 0 0;font-size:0.9rem;">Instituto Tecnologico Sitio Uno</p>
        </div>
        <div style="background:#fff;padding:30px;border:1px solid #e2e8f0;">
          <h2 style="color:#1a365d;margin-top:0;">Reporte de Calificaciones</h2>
          <p style="color:#2d3748;">Estimado/a <strong>${nombre}</strong>,</p>
          <p style="color:#2d3748;">A continuacion encontras el reporte de tus calificaciones:</p>

          <table style="width:100%;border-collapse:collapse;margin-top:16px;">
            <tr>
              <th style="padding:10px;background:#1a365d;color:#fff;text-align:left;">Materia</th>
              <th style="padding:10px;background:#1a365d;color:#fff;text-align:center;">Nota</th>
            </tr>
            ${notasHtml}
          </table>

          <div style="margin-top:20px;padding:16px;background:#f7fafc;border-radius:8px;text-align:center;">
            <p style="margin:0;color:#2d3748;">Tu promedio es:</p>
            <p style="margin:8px 0 0;font-size:2rem;font-weight:700;color:${colorPromedio};">${promedio}</p>
            <span style="display:inline-block;padding:4px 12px;border-radius:4px;background:${colorPromedio};color:#fff;font-weight:600;margin-top:4px;">${estado}</span>
          </div>

          ${mejorasHtml}
        </div>
        <div style="background:#1a365d;color:#fff;padding:16px;text-align:center;font-size:0.8rem;">
          <p style="margin:0;">ITSU - Instituto Tecnologico Sitio Uno</p>
          <p style="margin:4px 0 0;opacity:0.7;">Sistema de Registro de Calificaciones</p>
        </div>
      </div>`;

    try {
      const info = await transporter.sendMail({
        from: `"ITSU Calificaciones" <${process.env.GMAIL_USER}>`,
        to,
        subject: `Reporte de Calificaciones - ${nombre}`,
        html,
      });
      console.log('Correo enviado:', info.messageId);
      return info;
    } catch (error) {
      console.error('Error al enviar correo:', error.message);
      throw new Error(`Error SMTP: ${error.message}`);
    }
  },

  async sendCustom(to, subject, html) {
    if (!transporterReady) {
      throw new Error('El servidor SMTP no esta configurado correctamente.');
    }

    try {
      return await transporter.sendMail({
        from: `"ITSU Calificaciones" <${process.env.GMAIL_USER}>`,
        to,
        subject,
        html,
      });
    } catch (error) {
      console.error('Error al enviar correo custom:', error.message);
      throw new Error(`Error SMTP: ${error.message}`);
    }
  },
};

module.exports = emailService;
