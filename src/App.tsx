import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ProjectPage } from "./pages/ProjectPage/ProjectPage";
import { MainPage } from "./pages/MainPage/MainPage";
import { Header } from "./components/Header/Header";
import { Footer } from "./components/Footer/Footer";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/Portfolio/" element={<MainPage />} />
        <Route path="/Portfolio/projects/:id" element={<ProjectPage />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;