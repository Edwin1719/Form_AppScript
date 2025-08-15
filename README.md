# 🚀 Formulario CRM Profesional con Google Apps Script

> **Proyecto educativo:** De formulario básico a sistema CRM empresarial escalable

Un sistema completo de gestión de contactos que demuestra cómo evolucionar un formulario web simple hacia una solución CRM profesional usando tecnologías **100% gratuitas** de Google.

![Formulario CRM](https://img.shields.io/badge/Proyecto-CRM%20Form-blue?style=for-the-badge)
![Google Apps Script](https://img.shields.io/badge/Google%20Apps%20Script-4285F4?style=for-the-badge&logo=google&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 📊 ¿Qué hace este proyecto especial?

Este no es solo un formulario web común. Es una **demostración práctica** de cómo construir sistemas empresariales escalables usando herramientas gratuitas, perfecta para:

- 🎓 **Estudiantes** aprendiendo desarrollo web
- 💼 **Profesionales** buscando soluciones NoCode/LowCode  
- 🚀 **Startups** necesitando un CRM básico sin costos
- 📚 **Educadores** enseñando desarrollo práctico

## 🎯 Funcionalidades Implementadas

### ✨ **Formulario Inteligente**
- Interfaz moderna con animaciones CSS
- Validación de campos en tiempo real
- Campos CRM avanzados (Fuente, Prioridad)
- Diseño responsive y profesional

### 📧 **Sistema de Notificaciones**
- Emails automáticos con formato HTML
- Notificaciones instantáneas a administradores
- Template personalizable y profesional
- Gestión de errores robusta

### 📈 **Capacidades CRM**
- **Gestión de Estados:** Nuevo → En Proceso → Contactado → Cerrado
- **Priorización:** Alta, Media, Baja con códigos de color
- **Tracking de Fuentes:** YouTube, LinkedIn, Facebook, Instagram, Web, Email Marketing
- **Base de datos estructurada** en Google Sheets

### 🔧 **Arquitectura Escalable**
- Código modular y documentado
- Separación clara frontend/backend
- Sistema de configuración centralizado
- Logs detallados para debugging

## 🛠️ Stack Tecnológico

| Tecnología | Uso | ¿Por qué? |
|------------|-----|-----------|
| **HTML5 + CSS3** | Frontend | Estándares web modernos |
| **JavaScript Vanilla** | Lógica cliente | Sin dependencias externas |
| **Google Apps Script** | Backend | Serverless gratuito |
| **Google Sheets** | Base de datos | Fácil gestión y visualización |
| **Gmail API** | Notificaciones | Integración nativa |

## 🚀 Instalación Rápida

### **Paso 1: Preparar Google Sheets**
```
1. Crear nueva hoja de cálculo
2. Nombrar la pestaña: "Contactos"  
3. Agregar encabezados en fila 1:
   Fecha | Nombre | Email | Teléfono | Fuente | Prioridad | Mensaje | Estado
```

### **Paso 2: Configurar Google Apps Script**
```
1. Ir a script.google.com
2. Nuevo proyecto → Pegar código de Código.gs
3. Crear archivo index.html → Pegar código HTML
4. Configurar emails en CONFIG_EMAILS
5. Desplegar como Web App
```

### **Paso 3: Configuración**
```javascript
// Personalizar en Código.gs líneas 37-41
const CONFIG_EMAILS = {
  administrador: "tu-email@empresa.com",
  ventas: "ventas@empresa.com", 
  soporte: "soporte@empresa.com"
};
```

## 📋 Estructura del Proyecto

```
Form_AppScript/
├── 📄 Código.gs          # Backend Google Apps Script
├── 🌐 index.html         # Frontend del formulario  
├── 🧪 TestEmail.gs       # Utilidades de testing
├── 📚 README.md          # Esta documentación
└── 📁 docs/             # Documentación adicional
    ├── INSTALACION.md    # Guía paso a paso
    ├── FUNCIONALIDADES.md # Detalles técnicos
    └── ESCALABILIDAD.md   # Roadmap futuro
```

## 🎓 Casos de Uso Educativos

### **Para Estudiantes:**
- Aprender integración frontend/backend
- Entender APIs y servicios web
- Practicar JavaScript avanzado
- Conocer herramientas NoCode

### **Para Empresas:**
- Prototipo de CRM rápido
- Sistema de leads básico
- Formularios de contacto profesionales
- Base para sistemas más complejos

## 🔮 Roadmap de Funcionalidades

- [ ] 📊 Dashboard de administración web
- [ ] 📈 Reportes y analytics automáticos  
- [ ] 🔐 Sistema de autenticación
- [ ] 🔄 Integraciones con CRMs externos
- [ ] 📱 App móvil para gestión
- [ ] 🤖 Automatizaciones avanzadas

## 🤝 Contribuir

Este es un proyecto educativo abierto. ¡Las contribuciones son bienvenidas!

1. Fork el proyecto
2. Crea tu rama feature (`git checkout -b feature/nueva-funcionalidad`)  
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📞 Contacto

**Proyecto desarrollado para LinkedIn Learning**

- 📧 Email: databiq29@gmail.com
- 💼 LinkedIn: [Tu perfil]
- 🌐 Portfolio: [Tu sitio web]

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE.md](LICENSE.md) para detalles.

---

### 🌟 ¿Te gustó el proyecto?

Si este proyecto te ayudó o te parece útil:

- ⭐ Dale una estrella en GitHub
- 🔄 Compártelo en LinkedIn  
- 💬 Déjanos tu feedback
- 🚀 Úsalo en tus propios proyectos

**¡Hagamos que más personas aprendan desarrollo web práctico!**

