import { Routes, Route, Navigate } from "react-router-dom";
import ProfileViewer from "@/components/ProfileViewer";
import "./App.css";

function App() {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<ProfileViewer />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
