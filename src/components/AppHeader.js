function AppHeader({ author, currentFontSize, onFontSizeChange }) {
    const sizes = [
        { key: "small", iconSize: "12px", label: "Ma³a czcionka" },
        { key: "medium", iconSize: "16px", label: "Œrednia czcionka" },
        { key: "large", iconSize: "22px", label: "Du¿a czcionka" },
    ];

    return (
        <header className="app-header">
            <div className="author">
                Autor: <strong>{author}</strong>
            </div>
            <div className="font-controls" role="group" aria-label="Wybór rozmiaru czcionki">
                {sizes.map((item) => (
                    <button
                        key={item.key}
                        type="button"
                        title={item.label}
                        className={`font-btn ${currentFontSize === item.key ? "active" : ""}`}
                        style={{ fontSize: item.iconSize }}
                        onClick={() => onFontSizeChange(item.key)}
                    >
                        A
                    </button>
                ))}
            </div>
        </header>
    );
}

export default AppHeader;