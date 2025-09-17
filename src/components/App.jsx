import { useState } from "react";
import Navbar from "./Navbar";
import Home from "./Home";
import AccentColor from "./AccentColor";
import Footer from "./Footer";

function App() {
    const [content, setContent] = useState("home");
    function handleHome() {
        setContent("home");
    }
    function handleAccent() {
        setContent("accent");
    }
    return (
        <>
            <Navbar handleHome={handleHome} handleAccent={handleAccent} />
            <div className="space bg-body-secondary">
                {/* {content === "home" ? <Home /> : <AccentColor />} */}
                <Home />
            </div>
            <Footer />
        </>
    );
}

export default App;
