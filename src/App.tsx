import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MainPage } from "./pages/MainPage/MainPage";
import "./App.css";
import { Header } from "./components/Header/Header";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/project/:id" element={<MainPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;