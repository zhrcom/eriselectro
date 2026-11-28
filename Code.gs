/* Google Apps Script – recibe los formularios del sitio y los guarda en la hoja.
   1) Crea un Google Sheet nuevo. 2) Extensiones > Apps Script > pega este código.
   3) Implementar > Nueva implementación > Aplicación web > Ejecutar como: Yo / Acceso: Cualquiera.
   4) Copia la URL (termina en /exec) y pégala en SHEET_URL dentro de index.html. */
const EMAIL_AVISO = "lahbiberis@gmail.com"; // recibe un email con cada solicitud (borra para desactivar)

function doPost(e) {
  const p = e.parameter;
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) sh.appendRow(["Fecha", "Nombre", "Teléfono", "Servicio", "Mensaje", "Idioma"]);
  sh.appendRow([new Date(), p.name, p.phone, p.service, p.message, p.lang]);
  if (EMAIL_AVISO) MailApp.sendEmail(EMAIL_AVISO, "Nueva solicitud web – " + p.name,
    "Nombre: " + p.name + "\nTeléfono: " + p.phone + "\nServicio: " + p.service + "\nMensaje: " + p.message);
  return ContentService.createTextOutput("ok");
}
