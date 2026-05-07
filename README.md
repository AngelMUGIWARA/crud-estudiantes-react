# CRUD Estudiantes

## Descripción

Aplicación web tipo CRUD para gestionar estudiantes. Permite registrar, consultar, editar y eliminar estudiantes, almacenando la información en `localStorage` del navegador — sin necesidad de backend ni base de datos externa.

---

## Tecnologías utilizadas

| Tecnología | Descripción |
|---|---|
| **React** | Librería para construir la interfaz de usuario con componentes funcionales |
| **Vite** | Herramienta de construcción y servidor de desarrollo rápido |
| **JavaScript (ES6+)** | Lógica de la aplicación |
| **HTML** | Estructura base del proyecto |
| **CSS Puro** | Estilos personalizados sin frameworks externos |
| **localStorage** | Persistencia de datos en el navegador |

---

## Funcionalidades

- ✅ **Registro** de nuevos estudiantes con formulario validado
- 📋 **Consulta** de la lista completa de estudiantes registrados
- ✏️ **Edición** de registros existentes con precarga del formulario
- 🗑️ **Eliminación** de registros con confirmación previa
- 💾 **Persistencia** automática con `localStorage`
- 🔍 **Validaciones** de campos obligatorios y formato de correo
- 📱 **Diseño responsive** adaptado a dispositivos móviles

### Campos del estudiante
- `id` — Identificador único generado automáticamente
- `nombre` — Nombre completo del estudiante
- `matricula` — Número de matrícula
- `carrera` — Carrera o programa académico
- `correo` — Correo electrónico (validado)
- `semestre` — Semestre actual

---

## Instrucciones para ejecutar el proyecto

### Requisitos previos
- [Node.js](https://nodejs.org/) v18 o superior instalado

### Pasos

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar el servidor de desarrollo
npm run dev
```

Abre tu navegador en `http://localhost:5173` (o el puerto que indique la terminal).

---

## Estructura del proyecto

```
crud-estudiantes1/
├── public/
├── src/
│   ├── App.jsx        ← Componente principal con toda la lógica CRUD
│   ├── App.css        ← Estilos del componente
│   ├── index.css      ← Estilos globales y tipografía
│   └── main.jsx       ← Punto de entrada de React
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Evidencias

> 📸 Aquí se colocarán capturas de pantalla del sistema funcionando:

- Captura del formulario de registro
- Captura de la tabla de estudiantes con datos
- Captura del proceso de edición
- Captura de la confirmación de eliminación
- Captura en dispositivo móvil (responsive)

---

## Uso de IA

Se utilizó **Inteligencia Artificial** (Antigravity / Google DeepMind) como apoyo para generar la estructura inicial del CRUD, mejorar el diseño visual, validar la lógica de los componentes funcionales de React y redactar la documentación.

El estudiante revisó y comprende el funcionamiento general del proyecto: el flujo de datos con `useState` y `useEffect`, la lógica de validaciones, la persistencia con `localStorage` y la renderización condicional de la interfaz.

---

## Licencia

Proyecto de uso educativo — 2025.
