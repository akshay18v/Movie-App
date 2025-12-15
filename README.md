# React Movie Search App 🎬

[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)
[![Built with Vite](https://img.shields.io/badge/Built%20with-Vite-blue)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-17.0.2-blue?logo=react\&logoColor=white)](https://reactjs.org/)
[![TMDb API](https://img.shields.io/badge/API-TMDb-red)](https://www.themoviedb.org/)

A single-page application built with React that allows users to browse popular movies, search for specific titles, filter movies by **mood/genre**, and manage a list of favorite films. This project demonstrates core React concepts and real-world API integration.

---

## 🚀 Features

* **Browse Popular Movies** – View currently trending movies
* **Movie Search** – Search movies dynamically using the search bar
* **Mood-Based Filtering** – Filter movies based on mood/genre (Action, Comedy, Drama, etc.)
* **Favorite Movies** – Add or remove movies from a personalized favorites list
* **Client-Side Routing** – Seamless navigation using React Router DOM

---

## 🛠 Technologies Used

* **React.js** – Component-based UI development
* **JSX** – HTML-like syntax inside JavaScript
* **React Hooks** – `useState`, `useEffect`
* **React Router DOM** – Client-side routing
* **TMDb API** – Fetch movie data (titles, posters, release dates)
* **Vite** – Fast development server and build tool
* **CSS** – Styling and layout

---

## 🖥 Live Demo

🌐 **Live Website:** [https://movie-app-eta-orcin.vercel.app/](https://movie-app-eta-orcin.vercel.app/)

---

## 💻 How to Run Locally

### 1️⃣ Clone the repository

```bash
git clone https://github.com/akshay18v/react-movie-app.git
cd react-movie-app
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Get a TMDb API Key

1. Visit [https://www.themoviedb.org/](https://www.themoviedb.org/)
2. Sign up / Log in
3. Go to **Account Settings → API**
4. Generate a **v3 API key**

### 4️⃣ Create a `.env` file

```env
VITE_TMDB_API_KEY=YOUR_API_KEY
```

⚠️ **Do NOT commit your API key to GitHub**

### 5️⃣ Start the development server

```bash
npm run dev
```

Open in your browser:

```
http://localhost:5173
```

---

## 🙏 Acknowledgement

Inspired by **“Learn React in One Project”** by **Tech With Tim**.

This project was independently implemented for learning and portfolio purposes.

---
## 📌 Project Notes

- Educational and portfolio-focused project
- No user authentication or persistent storage
- Movie data fetched from TMDb API following usage guidelines
- Deployed on Vercel with performance monitoring enabled

