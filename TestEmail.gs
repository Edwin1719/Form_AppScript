// ==========================================
// ARCHIVO DE PRUEBA PARA NOTIFICACIONES EMAIL
// ==========================================

// Configuración de emails para prueba
const CONFIG_EMAILS_TEST = {
  administrador: "egqa1975@gmail.com",
  ventas: "eduqui0329@gmail.com",
  soporte: "databiq29@gmail.com"
};

// Función principal de prueba de email
function testEmailCompleto() {
  console.log("🔍 Iniciando diagnóstico completo de email...");
  
  try {
    // 1. Verificar permisos básicos
    console.log("1. Verificando permisos de Script...");
    const user = Session.getActiveUser().getEmail();
    console.log("Usuario activo:", user);
    
    // 2. Datos de prueba
    const datosTest = {
      fecha: new Date(),
      nombre: "Sistema de Prueba DATABiQ",
      correo: "contacto@prueba.com",
      telefono: "+57 300 123 4567",
      mensaje: "Este es un email de prueba del sistema de notificaciones. Si recibes este mensaje, el sistema está funcionando correctamente."
    };
    
    console.log("2. Datos de prueba preparados:", JSON.stringify(datosTest, null, 2));
    
    // 3. Intentar envío
    console.log("3. Intentando envío de email...");
    enviarNotificacionEmailTest(datosTest);
    
    console.log("✅ Prueba completada. Revisa tu email en 1-2 minutos.");
    console.log("📧 Email enviado a:", CONFIG_EMAILS_TEST.administrador);
    
  } catch (error) {
    console.error("❌ ERROR GENERAL:", error.message);
    console.error("Stack completo:", error.stack);
  }
}

// Función de envío de email para pruebas
function enviarNotificacionEmailTest(datos) {
  try {
    const destinatario = CONFIG_EMAILS_TEST.administrador;
    const asunto = `🔔 PRUEBA - Nuevo contacto desde formulario - ${datos.nombre}`;
    
    console.log("Preparando email para:", destinatario);
    console.log("Asunto:", asunto);
    
    const cuerpoEmail = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 2px solid #4DA1FF; padding: 20px;">
        <h1 style="color: #1A365D; text-align: center;">
          🧪 EMAIL DE PRUEBA - SISTEMA DATABIQ
        </h1>
        
        <div style="background: #f0f8ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h2 style="color: #1A365D; border-bottom: 2px solid #4DA1FF; padding-bottom: 10px;">
            📋 Nuevo Formulario Completado
          </h2>
          
          <p><strong>📅 Fecha:</strong> ${Utilities.formatDate(datos.fecha, Session.getScriptTimeZone(), "dd/MM/yyyy HH:mm:ss")}</p>
          <p><strong>👤 Nombre:</strong> ${datos.nombre}</p>
          <p><strong>📧 Email:</strong> <a href="mailto:${datos.correo}">${datos.correo}</a></p>
          <p><strong>📞 Teléfono:</strong> <a href="tel:${datos.telefono}">${datos.telefono}</a></p>
          
          <div style="background: white; padding: 15px; border-left: 4px solid #4DA1FF; margin-top: 15px;">
            <strong>💬 Mensaje:</strong><br>
            ${datos.mensaje}
          </div>
        </div>
        
        <div style="background: #28a745; color: white; padding: 15px; text-align: center; border-radius: 8px;">
          <h3>✅ SI RECIBES ESTE EMAIL, EL SISTEMA FUNCIONA CORRECTAMENTE</h3>
        </div>
        
        <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
          <p style="color: #666; font-size: 12px;">
            📊 Sistema DATABiQ - Prueba de Notificaciones<br>
            Generado: ${new Date().toISOString()}<br>
            Enviado desde Google Apps Script
          </p>
        </div>
      </div>
    `;
    
    console.log("Email HTML preparado (primeros 200 chars):", cuerpoEmail.substring(0, 200) + "...");
    
    // Intentar con GmailApp primero
    console.log("Intentando envío con GmailApp...");
    GmailApp.sendEmail(destinatario, asunto, "", {
      htmlBody: cuerpoEmail,
      name: "Sistema DATABiQ - Prueba"
    });
    
    console.log("✅ Email enviado exitosamente con GmailApp");
    
  } catch (error) {
    console.error("❌ Error en envío de email:", error.message);
    
    // Intentar método alternativo con MailApp
    try {
      console.log("🔄 Intentando método alternativo con MailApp...");
      const textoPlano = `
PRUEBA - Nuevo contacto desde formulario DATABiQ

📅 Fecha: ${Utilities.formatDate(datos.fecha, Session.getScriptTimeZone(), "dd/MM/yyyy HH:mm:ss")}
👤 Nombre: ${datos.nombre}
📧 Email: ${datos.correo}
📞 Teléfono: ${datos.telefono}

💬 Mensaje:
${datos.mensaje}

✅ SI RECIBES ESTE EMAIL, EL SISTEMA FUNCIONA CORRECTAMENTE
📊 Sistema DATABiQ - Prueba de Notificaciones
      `;
      
      MailApp.sendEmail(destinatario, asunto, textoPlano);
      console.log("✅ Email enviado exitosamente con MailApp (texto plano)");
      
    } catch (mailError) {
      console.error("❌ Error también con MailApp:", mailError.message);
      throw new Error("Ambos métodos de envío fallaron: " + error.message + " | " + mailError.message);
    }
  }
}

// Función de prueba simple solo con MailApp
function testEmailSimple() {
  console.log("🔍 Prueba simple con MailApp...");
  
  try {
    const destinatario = CONFIG_EMAILS_TEST.administrador;
    const asunto = "✅ Prueba Simple - Sistema DATABiQ";
    const mensaje = `
Hola,

Esta es una prueba simple del sistema de notificaciones.

Fecha: ${new Date()}
Sistema: DATABiQ Form Notifications

Si recibes este mensaje, el sistema básico está funcionando.

Saludos,
Sistema DATABiQ
    `;
    
    MailApp.sendEmail(destinatario, asunto, mensaje);
    console.log("✅ Email simple enviado a:", destinatario);
    
  } catch (error) {
    console.error("❌ Error en prueba simple:", error.message);
  }
}

// Función para verificar cuotas y límites
function verificarCuotasEmail() {
  console.log("📊 Verificando cuotas de email...");
  
  try {
    const cuotaRestante = MailApp.getRemainingDailyQuota();
    console.log("Cuota diaria restante:", cuotaRestante);
    
    if (cuotaRestante <= 0) {
      console.log("⚠️ PROBLEMA: Se agotó la cuota diaria de emails");
      console.log("💡 SOLUCIÓN: Espera hasta mañana o usa una cuenta diferente");
    } else {
      console.log("✅ Cuota disponible, el problema no es de límites");
    }
    
  } catch (error) {
    console.error("Error verificando cuotas:", error.message);
  }
}