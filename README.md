# NOVA.AI - Bio Link (Neo-Brutalism)

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)

Una página de "Bio Link" (estilo LinkTree) diseñada con una estética **Neo-Brutalista** vibrante para **Alex Nova (@nova.ai)**. Centraliza tus redes sociales, captura leads mediante integración con **n8n** y redirige a tus servicios principales.

## 🚀 Características

- **Diseño Neo-Brutalista**: Bordes gruesos, sombras marcadas, tipografía audaz (`Outfit` y `JetBrains Mono`) y colores neón de alto contraste.
- **Captura de Leads**: Integración directa con webhooks de **n8n** para el registro de correos electrónicos (Toolkit y Newsletter).
- **Avatar Interactivo**: Efecto 3D que voltea la imagen (IA vs Real) al pasar el cursor (o cada 2 segundos en móvil).
- **Mobile First**: Optimizado para dispositivos móviles con una experiencia de usuario fluida y llamativa.
- **Social Proof**: Contador de estadísticas clave para reforzar la autoridad de la marca.

## 🛠️ Stack Tecnológico

- **Frontend**: React + Vite
- **Estilos**: CSS nativo (Design Design System Neo-Brutalista)
- **Integración**: n8n (Webhooks)
- **Fuentes**: Google Fonts (Outfit, JetBrains Mono)

## 📦 Instalación y Desarrollo

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/agenciainsigniaia-oss/nova-bio-link.git
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Iniciar servidor de desarrollo:
   ```bash
   npm run dev
   ```

## ⚙️ Configuración del Webhook

El proyecto envía los datos de los leads a:
`https://imperio-digital-n8n.tt80uz.easypanel.host/webhook/nova-bio-link-lead`

### Payload enviado:
```json
{
  "email": "usuario@ejemplo.com",
  "source": "Toolkit" | "Newsletter",
  "timestamp": "2026-01-19T..."
}
```

## 📄 Licencia

Este proyecto está bajo la licencia MIT.

---
Creado por [NOVA.AI](https://www.skool.com/@carlos-dominguez-6330)
