# Hook useState – Shopping Offer (React + Vite + Vitest)

[![Node.js](https://img.shields.io/badge/node-%3E%3D18.x-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Vite](https://img.shields.io/badge/Vite-React-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Vitest](https://img.shields.io/badge/Tested%20with-Vitest-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)

A small lab to practice **React’s `useState`** with a simple *shopping offer* flow. Includes unit tests with **Vitest**.

---

## 🇺🇸 English

### ✨ Features
- Interactive offer buttons (`100`, `200`, `300`, `500`).
- Business rule: accept offer when `price >= (priceInitial - 100)`.
- Result message updates live: **accepted / denied**.
- Ready-to-run tests with `vitest`.

### 🚀 Quick start
```bash
git clone https://github.com/AlejoCNYT/Hook-Usestate-Funcionamiento.git
cd Hook-Usestate-Funcionamiento
npm ci        # or: npm install
npm run dev   # start Vite dev server
```
Open http://localhost:5173/

### 🧪 Tests
```bash
npm run ada-test   # runs Vitest
```

### 📁 Project structure
```
src/
  App.jsx
  __ada_test/
    App.test.jsx
```

### 🔧 Scripts
- `npm run dev` – start dev server
- `npm run build` – production build
- `npm run preview` – preview production build
- `npm run ada-test` – run unit tests (Vitest)

### ✅ Requirements
- Node.js >= 18
- npm >= 9 (recommended)

---

## 🇪🇸 Español

### ✨ Qué incluye
- Botones de oferta (`100`, `200`, `300`, `500`).
- Regla: aceptar cuando `price >= (priceInitial - 100)`.
- Mensaje dinámico: **oferta aceptada / denegada**.
- Pruebas listas con **Vitest**.

### 🚀 Inicio rápido
```bash
git clone https://github.com/AlejoCNYT/Hook-Usestate-Funcionamiento.git
cd Hook-Usestate-Funcionamiento
npm ci        # o: npm install
npm run dev   # inicia Vite
```
Abre http://localhost:5173/

### 🧪 Pruebas
```bash
npm run ada-test
```

### 📁 Estructura
```
src/
  App.jsx
  __ada_test/
    App.test.jsx
```

### 🔧 Scripts
- `npm run dev` – servidor de desarrollo
- `npm run build` – build de producción
- `npm run preview` – previsualizar build
- `npm run ada-test` – ejecutar tests (Vitest)

### ✅ Requisitos
- Node.js >= 18
- npm >= 9 (recomendado)

---

## 🇵🇹 Português (extra)
- Projeto simples para praticar `useState` com botões de oferta.
- Regra de negócio: aceitar se `preço >= (priceInitial - 100)`.
- Testes com **Vitest**: `npm run ada-test`.

---

## 🐙 Contributing
Pull Requests welcome! Please keep code clean and tests passing.

## 📄 License
MIT
