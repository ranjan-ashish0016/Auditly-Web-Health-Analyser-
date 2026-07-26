import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Features from "./pages/Features";
import RecentAudits from "./pages/RecentAudits";
import About from "./pages/About";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function App() {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/features" element={<Features />} />
                <Route path="/recent" element={<RecentAudits />} />
                <Route path="/about" element={<About />} />
            </Routes>
            <Footer />
        </>
    );
}
