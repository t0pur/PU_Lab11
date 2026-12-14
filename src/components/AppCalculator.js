import { useState } from "react";
import AppActionButton from "./AppActionButton";
import AppCalculationHistory from "./AppCalculationHistory";

function compareNumbers(valueA, valueB) {
    if (valueA.trim() === "" || valueB.trim() === "") {
        return "";
    }

    const numA = Number(valueA);
    const numB = Number(valueB);

    if (Number.isNaN(numA) || Number.isNaN(numB)) {
        return "";
    }

    if (numA > numB) {
        return "Liczba A jest większa od liczby B";
    }
    if (numA < numB) {
        return "Liczba A jest mniejsza od liczby B";
    }
    return "Liczba A jest równa liczbie B";
}

function AppCalculator() {
    const [a, setA] = useState("");
    const [b, setB] = useState("");
    const [result, setResult] = useState("");
    const [comparison, setComparison] = useState("");
    const [history, setHistory] = useState([]);

    const isInvalidInput =
        a.trim() === "" ||
        b.trim() === "" ||
        Number.isNaN(Number(a)) ||
        Number.isNaN(Number(b));

    const handleChangeA = (event) => {
        const nextA = event.target.value;
        setA(nextA);
        setComparison(compareNumbers(nextA, b));
    };

    const handleChangeB = (event) => {
        const nextB = event.target.value;
        setB(nextB);
        setComparison(compareNumbers(a, nextB));
    };

    const handleOperation = (operation) => {
        if (isInvalidInput) {
            return;
        }

        const numA = Number(a);
        const numB = Number(b);

        if (operation === "/" && numB === 0) {
            setResult("Nie można dzielić przez 0");
            return;
        }

        let calculatedResult;
        switch (operation) {
            case "+":
                calculatedResult = numA + numB;
                break;
            case "-":
                calculatedResult = numA - numB;
                break;
            case "*":
                calculatedResult = numA * numB;
                break;
            case "/":
                calculatedResult = numA / numB;
                break;
            default:
                return;
        }

        const currentComparison = compareNumbers(a, b);
        setResult(String(calculatedResult));
        setComparison(currentComparison);

        const newEntry = {
            id: Date.now() + Math.random(),
            a: numA,
            b: numB,
            operation,
            result: calculatedResult,
            comparison: currentComparison,
        };

        setHistory((prevHistory) => [...prevHistory, newEntry]);
    };

    const handleRestoreHistory = (index) => {
        const selectedRecord = history[index];
        if (!selectedRecord) {
            return;
        }

        setA(String(selectedRecord.a));
        setB(String(selectedRecord.b));
        setResult(String(selectedRecord.result));
        setComparison(selectedRecord.comparison);
        setHistory((prevHistory) => prevHistory.slice(0, index + 1));
    };

    return (
        <div className="calculator">
            <div className="fields-row">
                <div className="field-group">
                    <label htmlFor="input-a">A</label>
                    <input
                        id="input-a"
                        type="number"
                        step="any"
                        value={a}
                        onChange={handleChangeA}
                        placeholder="Wpisz liczbę A"
                    />
                </div>

                <div className="field-group">
                    <label htmlFor="input-b">B</label>
                    <input
                        id="input-b"
                        type="number"
                        step="any"
                        value={b}
                        onChange={handleChangeB}
                        placeholder="Wpisz liczbę B"
                    />
                </div>
            </div>

            <div className="actions-row">
                <AppActionButton
                    label="+"
                    onClick={() => handleOperation("+")}
                    disabled={isInvalidInput}
                />
                <AppActionButton
                    label="-"
                    onClick={() => handleOperation("-")}
                    disabled={isInvalidInput}
                />
                <AppActionButton
                    label="*"
                    onClick={() => handleOperation("*")}
                    disabled={isInvalidInput}
                />
                <AppActionButton
                    label="/"
                    onClick={() => handleOperation("/")}
                    disabled={isInvalidInput}
                />
            </div>

            <div className="fields-row">
                <div className="field-group">
                    <label htmlFor="output-result">Wynik</label>
                    <input
                        id="output-result"
                        type="text"
                        value={result}
                        readOnly
                        placeholder="Wynik działania"
                    />
                </div>

                <div className="field-group">
                    <label htmlFor="output-comparison">Porównanie</label>
                    <input
                        id="output-comparison"
                        type="text"
                        value={comparison}
                        readOnly
                        placeholder="Porównanie liczb A i B"
                    />
                </div>
            </div>

            <AppCalculationHistory
                history={history}
                onRestore={handleRestoreHistory}
            />
        </div>
    );
}

export default AppCalculator;