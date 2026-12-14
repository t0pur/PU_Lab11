import { useState } from "react";
import AppHeader from "./components/AppHeader";
import AppCalculator from "./components/AppCalculator";
import "./App.css";

const FONT_SIZES = {
    small: "13px",
    medium: "16px",
    large: "20px",
};

function App() {
    const [fontSize, setFontSize] = useState("medium");

    return (
        <div className="app" style={{ fontSize: FONT_SIZES[fontSize] }}>
            <AppHeader
                author="Alan Toporek"
                currentFontSize={fontSize}
                onFontSizeChange={setFontSize}
            />
            <main>
                <AppCalculator />
            </main>
        </div>
    );
}

export default App;