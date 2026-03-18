import { BrowserRouter, Routes, Route } from "react-router-dom";
import Welcome from "./pages/Welcome";
import Intro from "./pages/Intro";
import Home from "./pages/Home";
import Pilar from "./pages/Pilar";
import Detail from "./pages/Detail";
import Contacts from "./pages/Contacts";
import Chat from "./pages/Chat";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/intro" element={<Intro />} />
        <Route path="/home" element={<Home />} />
        <Route path="/pilar/:tipo" element={<Pilar />} />
        <Route path="/detail/:tipo/:itemId" element={<Detail />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/chat" element={<Chat />} />
      </Routes>
    </BrowserRouter>
  );
}