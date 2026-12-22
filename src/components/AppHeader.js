import { useContext } from "react";
import { FontContext } from "./FontProvider";

function AppHeader({ author }) {
  const { fontSize, setFontSize } = useContext(FontContext);

  return (
    <header className="app-header">
      <div className="author">
        Autor: <strong>{author}</strong>
      </div>
      <div className="font-controls">
        <button
          type="button"
          className={`font-btn ${fontSize === "13px" ? "active" : ""}`}
          style={{ fontSize: "12px" }}
          onClick={() => setFontSize("13px")}
        >
          A
        </button>
        <button
          type="button"
          className={`font-btn ${fontSize === "16px" ? "active" : ""}`}
          style={{ fontSize: "16px" }}
          onClick={() => setFontSize("16px")}
        >
          A
        </button>
        <button
          type="button"
          className={`font-btn ${fontSize === "20px" ? "active" : ""}`}
          style={{ fontSize: "22px" }}
          onClick={() => setFontSize("20px")}
        >
          A
        </button>
      </div>
    </header>
  );
}

export default AppHeader;
