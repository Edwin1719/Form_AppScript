function doGet() {
    return HtmlService.createHtmlOutputFromFile('index')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }

  function doPost(e) {
    try {
      const nombre = e.parameter.nombre;
      const correo = e.parameter.correo;
      const telefono = e.parameter.telefono;
      const fuente = e.parameter.fuente;
      const prioridad = e.parameter.prioridad;
      const mensaje = e.parameter.mensaje;

      const ss = SpreadsheetApp.getActiveSpreadsheet();
      const hoja = ss.getSheetByName("Contactos");
      const fecha = new Date();
      const estado = "Nuevo"; // Estado por defecto
      
      hoja.appendRow([fecha, nombre, correo, telefono, fuente, prioridad, mensaje, estado]);

      // Enviar notificación por email después de guardar los datos
      console.log("📧 Intentando enviar notificación para:", nombre);
      enviarNotificacionEmail({
        fecha: fecha,
        nombre: nombre,
        correo: correo,
        telefono: telefono,
        fuente: fuente,
        prioridad: prioridad,
        mensaje: mensaje,
        estado: estado
      });
      console.log("✅ Función de email completada");

      return ContentService.createTextOutput(JSON.stringify({ mensaje: "✔️ Datos registrados." }))
        .setMimeType(ContentService.MimeType.JSON);
    } catch (err) {
      return ContentService.createTextOutput(JSON.stringify({ mensaje: "❌ Error: " + err.message }))
        .setMimeType(ContentService.MimeType.JSON);
    }
  }

  // Configuración de notificaciones - PERSONALIZAR ESTOS EMAILS
  const CONFIG_EMAILS = {
    administrador: "egqa1975@gmail.com",
    ventas: "eduqui0329@gmail.com",
    soporte: "databiq29@gmail.com"
  };

  function enviarNotificacionEmail(datos) {
    try {
      const destinatario = CONFIG_EMAILS.administrador; // Email principal
      const asunto = `🔔 Nuevo contacto desde formulario - ${datos.nombre}`;
      
      const cuerpoEmail = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1A365D; border-bottom: 2px solid #4DA1FF; padding-bottom: 10px;">
            📋 Nuevo Formulario Completado
          </h2>
          
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>📅 Fecha:</strong> ${Utilities.formatDate(datos.fecha, Session.getScriptTimeZone(), "dd/MM/yyyy HH:mm:ss")}</p>
            <p><strong>👤 Nombre:</strong> ${datos.nombre}</p>
            <p><strong>📧 Email:</strong> <a href="mailto:${datos.correo}">${datos.correo}</a></p>
            <p><strong>📞 Teléfono:</strong> <a href="tel:${datos.telefono}">${datos.telefono}</a></p>
            
            <hr style="margin: 15px 0; border: 1px solid #e0e0e0;">
            
            <div style="display: flex; gap: 20px; margin: 15px 0;">
              <div style="background: white; padding: 10px; border-radius: 5px; flex: 1;">
                <strong>📍 Fuente:</strong> ${datos.fuente}
              </div>
              <div style="background: white; padding: 10px; border-radius: 5px; flex: 1;">
                <strong>⚡ Prioridad:</strong> ${datos.prioridad}
              </div>
              <div style="background: white; padding: 10px; border-radius: 5px; flex: 1;">
                <strong>🏷️ Estado:</strong> ${datos.estado}
              </div>
            </div>
            
            <p><strong>💬 Mensaje:</strong></p>
            <div style="background: white; padding: 15px; border-left: 4px solid #4DA1FF; margin-top: 10px;">
              ${datos.mensaje}
            </div>
          </div>
          
          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
            <p style="color: #666; font-size: 12px;">
              📊 Sistema DATABiQ - Formulario Empresarial<br>
              Generado automáticamente - No responder a este email
            </p>
          </div>
        </div>
      `;
      
      GmailApp.sendEmail(destinatario, asunto, "", {
        htmlBody: cuerpoEmail,
        name: "Sistema DATABiQ"
      });
      
      console.log("Notificación enviada correctamente a:", destinatario);
      
    } catch (error) {
      console.error("Error enviando notificación:", error.message);
      // No interrumpir el flujo principal si falla el email
    }
  }

  function testManual() {
    try {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      console.log("Hoja encontrada:", ss.getName());

      const hoja = ss.getSheetByName("Contactos");
      console.log("Pestaña encontrada:", hoja.getName());

      hoja.appendRow([new Date(), "Test Manual", "test@email.com", "123456789", "Mensaje de prueba"]);
      console.log("Datos insertados correctamente");

    } catch (error) {
      console.error("Error:", error.message);
    }
  }

  // NUEVA FUNCIÓN DE PRUEBA PARA EMAIL
  function testEmail() {
    try {
      console.log("Iniciando prueba de email...");
      
      const datosTest = {
        fecha: new Date(),
        nombre: "Prueba Sistema",
        correo: "test@test.com",
        telefono: "123456789",
        mensaje: "Email de prueba del sistema"
      };
      
      enviarNotificacionEmail(datosTest);
      console.log("✅ Función de email ejecutada sin errores");
      
    } catch (error) {
      console.error("❌ Error en test de email:", error.message);
      console.error("Stack:", error.stack);
    }
  }