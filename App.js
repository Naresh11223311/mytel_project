import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Recharge from "./pages/Recharge.jsx";
import Convert from "./pages/Convert.jsx";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-800">
        <Navbar />
        <div className="p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recharge" element={<Recharge />} />
            <Route path="/convert" element={<Convert />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
