import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Baselyout from "./components/layout/Baselyout";
import Repositories from "./pages/repositories";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Baselyout />}>
          <Route path="/" element={<Home />} />
          <Route path="/repositories/:username" element={<Repositories />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;