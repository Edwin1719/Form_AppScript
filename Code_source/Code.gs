function doGet() {
    return HtmlService.createHtmlOutputFromFile('index')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }

  function doPost(e) {
    try {
      const nombre = e.parameter.nombre;
      const correo = e.parameter.correo;
      const telefono = e.parameter.telefono;
      const mensaje = e.parameter.mensaje;

      const ss = SpreadsheetApp.getActiveSpreadsheet();
      const hoja = ss.getSheetByName("Contactos");
      hoja.appendRow([new Date(), nombre, correo, telefono, mensaje]);

      return ContentService.createTextOutput(JSON.stringify({ mensaje: "✔️ Datos registrados." }))
        .setMimeType(ContentService.MimeType.JSON);
    } catch (err) {
      return ContentService.createTextOutput(JSON.stringify({ mensaje: "❌ Error: " + err.message }))
        .setMimeType(ContentService.MimeType.JSON);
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