function AppCalculationHistory({ history, onRestore }) {
    if (history.length === 0) {
        return (
            <section className="history-section">
                <h3>Historia działań</h3>
                <p className="empty-history">Brak wykonanych działań.</p>
            </section>
        );
    }

    return (
        <section className="history-section">
            <h3>Historia działań</h3>
            <table className="history-table">
                <thead>
                    <tr>
                        <th>A</th>
                        <th>Działanie</th>
                        <th>B</th>
                        <th>Wynik</th>
                        <th>Akcja</th>
                    </tr>
                </thead>
                <tbody>
                    {history.map((record, index) => (
                        <tr key={record.id}>
                            <td>{record.a}</td>
                            <td>{record.operation}</td>
                            <td>{record.b}</td>
                            <td>{record.result}</td>
                            <td>
                                <button
                                    type="button"
                                    className="restore-btn"
                                    onClick={() => onRestore(index)}
                                >
                                    Przywróć
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}

export default AppCalculationHistory;