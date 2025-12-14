
import {Routes, Route } from "react-router-dom";
import "./css/app.css";
import Moviecard from "./components/movie-card";
import Home from"./pages/home"
import Favorite from "./pages/Favorites";
import { MovieProvider } from "./contexts/MovieContext";
import NavBar from "./components/NavBar";

function App() {
return (
  <MovieProvider>
    <NavBar />
  <main className="main-content">
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/favorites" element={<Favorite />}/>
    </Routes>

  </main>
  </MovieProvider>
  
  
  )
  
 
}

export default App;
