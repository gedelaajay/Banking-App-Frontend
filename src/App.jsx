import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Transfer from "./pages/Transfer";
import History from "./pages/History";
import Profile from "./pages/Profile";
import Home from "./pages/Home.jsx";
function App() {
  return (
    <BrowserRouter>

      <Routes>

  <Route path="/" element={<Home />} />

  <Route path="/login" element={<Login />} />

  <Route path="/register" element={<Register />} />

  <Route path="/dashboard" element={<Dashboard />} />

  <Route path="/transfer" element={<Transfer />} />

  <Route path="/history" element={<History />} />

  <Route path="/profile" element={<Profile />} />

</Routes>

    </BrowserRouter>
  );
}

export default App;