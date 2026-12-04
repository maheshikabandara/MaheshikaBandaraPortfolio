import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from "./HomePage";
import WebsiteAuditPage from "./WebsiteAuditPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/website-audit" element={<WebsiteAuditPage />} />
      </Routes>
    </BrowserRouter>
  );
}
