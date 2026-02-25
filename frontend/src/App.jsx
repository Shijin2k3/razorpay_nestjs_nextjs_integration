import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import SuccessPage from "./pages/SuccessPage";
import FailedPage from "./pages/FailedPage";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/failed" element={<FailedPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
