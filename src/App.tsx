import { Routes, Route, useNavigate } from "react-router-dom";
import { useTheme } from "./hooks/useTheme";
import Landing from "./pages/Landing";
import Builder from "./pages/Builder";

export default function App() {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();

  return (
    <Routes>
      <Route path="/" element={<Landing onBuild={() => navigate("/build")} />} />
      <Route
        path="/build"
        element={<Builder theme={theme} setTheme={setTheme} onBack={() => navigate("/")} />}
      />
    </Routes>
  );
}
