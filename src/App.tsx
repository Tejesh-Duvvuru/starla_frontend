import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router";
import UploadExtractor from "./components/UploadExtractor";
import ItemList from "./components/ItemList";
import "./App.css";
// import { createBrowserRouter, RouterProvider, Outlet } from "react-router";

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <nav className="navbar">
          <Link to="/">Upload & Extract</Link>
          <Link to="/list">View All Items</Link>
        </nav>
        <Routes>
          <Route path="/" element={<UploadExtractor />} />
          <Route path="/list" element={<ItemList />} />
        </Routes>
      </div>
    </Router>
  );
}
