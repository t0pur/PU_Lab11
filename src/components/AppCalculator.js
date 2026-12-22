import { useEffect, useReducer, useState } from "react";
import AppActionButton from "./AppActionButton";
import AppCalculationHistory from "./AppCalculationHistory";
import { useKalkulator } from "../hooks/useKalkulator";

function statusReducer(state, action) {
  switch (action.type) {
    case "MODIFIED_A":
      return "Zmodyfikowano wartość liczby A";
    case "MODIFIED_B":
      return "Zmodyfikowano wartość liczby B";
    case "CALCULATED":
      return "Wykonano obliczenia";
    case "RESTORED":
      return "Przywrócono historyczny stan";
    default:
      return state;
  }
}

function AppCalculator() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState("");
  const [comparison, setComparison] = useState("");
  const [status, dispatchStatus] = useReducer(statusReducer, "Brak");

  const { history, dodaj, odejmij, pomnoz, podziel, przywrocZHistorii } =
    useKalkulator({ a, b, setA, setB, setResult });

  const isDisabled = a === "" || b === "";

  useEffect(() => {
    if (a === "" || b === "") {
      setComparison("");
      return;
    }

    const numA = Number(a);
    const numB = Number(b);

    if (numA > numB) {
      setComparison("Liczba A jest większa od liczby B");
    } else if (numA < numB) {
      setComparison("Liczba A jest mniejsza od liczby B");
    } else {
      setComparison("Liczba A jest równa liczbie B");
    }
  }, [a, b]);

  const handleAction = (fn) => {
    fn();
    dispatchStatus({ type: "CALCULATED" });
  };

  const handleRestore = (index) => {
    przywrocZHistorii(index);
    dispatchStatus({ type: "RESTORED" });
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
            onChange={(e) => {
              setA(e.target.value);
              dispatchStatus({ type: "MODIFIED_A" });
            }}
          />
        </div>

        <div className="field-group">
          <label htmlFor="input-b">B</label>
          <input
            id="input-b"
            type="number"
            step="any"
            value={b}
            onChange={(e) => {
              setB(e.target.value);
              dispatchStatus({ type: "MODIFIED_B" });
            }}
          />
        </div>
      </div>

      <div className="actions-row">
        <AppActionButton label="+" onClick={() => handleAction(dodaj)} disabled={isDisabled} />
        <AppActionButton label="-" onClick={() => handleAction(odejmij)} disabled={isDisabled} />
        <AppActionButton label="*" onClick={() => handleAction(pomnoz)} disabled={isDisabled} />
        <AppActionButton label="/" onClick={() => handleAction(podziel)} disabled={isDisabled} />
      </div>

      <div className="fields-row">
        <div className="field-group">
          <label htmlFor="output-result">Wynik</label>
          <input id="output-result" type="text" value={result} readOnly />
        </div>

        <div className="field-group">
          <label htmlFor="output-comparison">Porównanie</label>
          <input id="output-comparison" type="text" value={comparison} readOnly />
        </div>
      </div>

      <div className="field-group status-row">
        <label htmlFor="output-status">Ostatnia czynność</label>
        <input id="output-status" type="text" value={status} readOnly />
      </div>

      <AppCalculationHistory history={history} onRestore={handleRestore} />
    </div>
  );
}

export default AppCalculator;
