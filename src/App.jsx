import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="*" element={<h1 className="text-center mt-10 text-2xl font-bold">404 Not Found</h1>} />
      </Routes>
    </Router>
  );
}

export default App;
