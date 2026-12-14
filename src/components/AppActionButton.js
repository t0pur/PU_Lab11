function AppActionButton({ label, onClick, disabled }) {
    return (
        <button
            type="button"
            className="action-btn"
            onClick={onClick}
            disabled={disabled}
        >
            {label}
        </button>
    );
}

export default AppActionButton;