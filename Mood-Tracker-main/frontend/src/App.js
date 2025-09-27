import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Home from "./components/Home";
import History from "./components/History"; 
import Export from "./components/Export";

function App() {
  return (
    <div className="App min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <BrowserRouter>
        <Navigation />
        <main className="pb-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/history" element={<History />} />
            <Route path="/export" element={<Export />} />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  );
}

export default App;