# 📋 Guía de Instalación Completa

> **Tiempo estimado:** 15-20 minutos  
> **Nivel:** Principiante a Intermedio

## 🎯 Requisitos Previos

- ✅ Cuenta de Google (Gmail)
- ✅ Navegador web moderno (Chrome, Firefox, Safari)
- ✅ Conocimientos básicos de copiar y pegar código

## 📊 Paso 1: Crear la Hoja de Cálculo

### 1.1 Crear nueva hoja
1. Ve a [sheets.google.com](https://sheets.google.com)
2. Clic en **"+ Crear"** 
3. Nombra tu archivo: `"CRM-Formulario-Contactos"`

### 1.2 Configurar estructura de datos
1. **Renombrar pestaña:** Clic derecho en "Hoja 1" → Cambiar nombre → `"Contactos"`
2. **Agregar encabezados** en la fila 1:

| A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|
| **Fecha** | **Nombre** | **Email** | **Teléfono** | **Fuente** | **Prioridad** | **Mensaje** | **Estado** |

### 1.3 Formatear encabezados (Opcional)
- Seleccionar fila 1
- **Negrita:** Ctrl+B
- **Color de fondo:** Azul claro
- **Congelar fila:** Ver → Congelar → 1 fila

---

## ⚙️ Paso 2: Configurar Google Apps Script

### 2.1 Abrir Editor de Scripts
1. En tu hoja de cálculo: **Extensiones** → **Apps Script**
2. Se abrirá una nueva pestaña con el editor

### 2.2 Configurar archivo principal
1. **Renombrar proyecto:** Clic en "Proyecto sin título" → `"CRM-Formulario"`
2. **Renombrar archivo:** Clic en "Código.gs" → `"Backend"`
3. **Borrar contenido** del archivo y pegar el código de `Código.gs`

### 2.3 Crear archivo HTML
1. **Nuevo archivo:** Clic en **"+"** → **Archivo HTML**
2. **Nombrar:** `index`
3. **Borrar contenido** y pegar el código de `index.html`

### 2.4 Configurar emails de notificación
En el archivo `Backend.gs`, buscar las líneas 37-41:

```javascript
const CONFIG_EMAILS = {
  administrador: "TU-EMAIL@gmail.com",     // 👈 Cambiar aquí
  ventas: "ventas@tuempresa.com",          // 👈 Opcional
  soporte: "soporte@tuempresa.com"         // 👈 Opcional
};
```

**⚠️ IMPORTANTE:** Reemplaza `"TU-EMAIL@gmail.com"` con tu email real.

---

## 🚀 Paso 3: Desplegar como Web App

### 3.1 Autorizar permisos
1. **Guardar proyecto:** Ctrl+S
2. **Ejecutar función:** Seleccionar `doGet` → Clic **"Ejecutar"**
3. **Autorizar permisos:** 
   - Clic **"Revisar permisos"**
   - Seleccionar tu cuenta Google
   - **"Ir a [nombre del proyecto] (no seguro)"**
   - **"Permitir"**

### 3.2 Crear implementación
1. **Botón "Implementar"** → **"Nueva implementación"**
2. **Configuración:**
   - **Tipo:** Aplicación web
   - **Descripción:** `"Formulario CRM v1.0"`
   - **Ejecutar como:** Yo
   - **Acceso:** Cualquier usuario
3. **Clic "Implementar"**

### 3.3 Obtener URL
1. **Copiar URL** de la implementación
2. **Guardar URL** en lugar seguro
3. **Abrir URL** en nueva pestaña para probar

---

## 🧪 Paso 4: Probar el Sistema

### 4.1 Verificar formulario
- ✅ El formulario se carga correctamente
- ✅ Todos los campos están visibles
- ✅ Los dropdowns funcionan
- ✅ El diseño se ve profesional

### 4.2 Realizar prueba completa
1. **Llenar formulario** con datos de prueba:
   - Nombre: `"Prueba Sistema"`
   - Email: `"test@prueba.com"`
   - Teléfono: `"123456789"`
   - Fuente: Seleccionar cualquier opción
   - Prioridad: Seleccionar cualquier opción
   - Mensaje: `"Email de prueba del sistema"`

2. **Enviar formulario**
3. **Verificar en Google Sheets:** Los datos deben aparecer en nueva fila
4. **Verificar email:** Debe llegar notificación a tu email

### 4.3 Troubleshooting común

| Problema | Solución |
|----------|----------|
| **Formulario no carga** | Verificar URL, revisar permisos |
| **Error "Hoja no encontrada"** | Verificar que la pestaña se llame "Contactos" |
| **No llega email** | Revisar spam, verificar email en CONFIG_EMAILS |
| **Error de permisos** | Re-autorizar permisos en Apps Script |

---

## 🔧 Paso 5: Personalización Básica

### 5.1 Cambiar colores y estilos
En `index.html`, buscar la sección `<style>` y modificar:

```css
/* Cambiar color principal */
#1A365D → Tu color hexadecimal

/* Cambiar color secundario */
#4DA1FF → Tu color hexadecimal
```

### 5.2 Personalizar logo
Reemplazar URL del logo en línea 112 de `index.html`:
```html
<img src="TU-LOGO-URL.png" alt="Tu Logo" class="logo">
```

### 5.3 Agregar más campos fuente
En `index.html`, agregar nuevas opciones al select de fuente:
```html
<option value="TikTok">📱 TikTok</option>
<option value="Twitter">🐦 Twitter</option>
```

---

## 📈 Paso 6: Configuración Avanzada

### 6.1 Múltiples destinatarios de email
En `Backend.gs`, modificar función `enviarNotificacionEmail`:

```javascript
// Enviar a múltiples emails
const destinatarios = [
  CONFIG_EMAILS.administrador,
  CONFIG_EMAILS.ventas,
  CONFIG_EMAILS.soporte
];

destinatarios.forEach(email => {
  GmailApp.sendEmail(email, asunto, "", {htmlBody: cuerpoEmail});
});
```

### 6.2 Validación de dominio de email
Agregar validación adicional en el frontend:

```javascript
function validarEmail(email) {
  const dominiosPermitidos = ['gmail.com', 'hotmail.com', 'tuempresa.com'];
  const dominio = email.split('@')[1];
  return dominiosPermitidos.includes(dominio);
}
```

---

## ✅ Checklist Final

- [ ] ✅ Hoja de cálculo creada y configurada
- [ ] ✅ Apps Script configurado con códigos
- [ ] ✅ Emails personalizados en CONFIG_EMAILS
- [ ] ✅ Web App desplegada y URL guardada
- [ ] ✅ Prueba completa realizada exitosamente
- [ ] ✅ Email de notificación recibido
- [ ] ✅ Datos guardados correctamente en Sheets

---

## 🆘 Soporte

¿Problemas con la instalación?

1. **Revisar logs:** Apps Script → Executions
2. **Verificar permisos:** Ensure all Google APIs are enabled
3. **Consultar documentación:** README.md
4. **Contactar soporte:** databiq29@gmail.com

---

**🎉 ¡Felicitaciones! Tu formulario CRM está listo para usar.**

**Siguiente paso:** Revisar [FUNCIONALIDADES.md](FUNCIONALIDADES.md) para conocer todas las capacidades del sistema.