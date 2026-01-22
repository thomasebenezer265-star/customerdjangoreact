import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import "./App.css";

import Register from "./Register";
import Login from "./Login";
import Feedback from "./Feedback";
import Home from "./Home";
import Admin from "./Admin";

function App() {
  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/admin" element={<Admin />} />

        </Routes>
      </div>
    </>
  );
}

export default App;
