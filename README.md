# 🪷 Mi catálogo de plantas acuáticas

App web hecha con **React** para llevar el control de mi colección de plantas acuáticas de **Garden Oaxaca**, con el clima de Oaxaca en tiempo real para saber cuándo revisar el agua.

🌐 **Ver la app en vivo:** [TU-LINK-AQUI](https://mi-primer-react-sooty.vercel.app/)

## ✨ Funciones

- 🌱 Agregar plantas con botón o con la tecla Enter
- 🗑️ Borrar plantas de la colección
- 💾 Las plantas se guardan en el navegador (no se pierden al recargar)
- 🌤️ Clima actual de Oaxaca: temperatura, humedad y lluvia
- 🚿 Consejo automático: avisa si toca revisar el agua de las plantas

## 🛠️ Tecnologías

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/)
- [Open-Meteo API](https://open-meteo.com/) para el clima
- Publicado en [Vercel](https://vercel.com/)

## 🧠 Lo que aprendí

| Concepto | Dónde lo usé |
|---|---|
| Componentes y props | `Tarjeta.jsx` recibe nombre, emoji y descripción |
| Estado con `useState` | La lista de plantas y la caja de texto |
| Listas con `map` y `filter` | Mostrar y borrar plantas |
| `useEffect` + `localStorage` | Guardar las plantas en el navegador |
| `fetch` a una API | `Clima.jsx` trae el clima de Oaxaca |
| Git y GitHub | Commits con Conventional Commits y despliegue en Vercel |

## 🚀 Cómo correrlo en tu computadora

```bash
git clone https://github.com/ricardoperez1-netizen/mi-primer-react.git
cd mi-primer-react
npm install
npm run dev
```

Abre http://localhost:5173

## 👤 Autor

**Ricardo Pérez Hernández**: estudiante de Ingeniería en Sistemas Computacionales en Oaxaca, aprendiendo React y React Native.

- GitHub: [@ricardoperez1-netizen](https://github.com/ricardoperez1-netizen)
- Proyecto relacionado: [Garden Oaxaca](https://ricardoperez1-netizen.github.io/garden-oaxaca/)