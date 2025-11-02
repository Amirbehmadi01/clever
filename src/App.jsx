
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Checklist from "./pages/Checklist";
import PreviousChecklists from "./pages/PreviousChecklists";
import BackButton from "./components/BackButton";
import "./App.css";

function App() {
  return (
    <Router>
      <div style={{ direction: "rtl", fontFamily: "sans-serif" }}>
        {/* دکمه‌ی برگشت (در تمام صفحات به جز Home) */}
        <BackButton />

        {/* مسیرها */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/checklist/:type" element={<Checklist />} />
          <Route
            path="/checklist/:type/previous"
            element={<PreviousChecklists />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;