import { useEffect, useState } from "react";

export function useKalkulator({ a, b, setA, setB, setResult }) {
  const [history, setHistory] = useState(() => {
    const saved = sessionStorage.getItem("historia");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (history.length > 0) {
      const last = history[history.length - 1];
      setA(String(last.a));
      setB(String(last.b));
      setResult(String(last.result));
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem("historia", JSON.stringify(history));
  }, [history]);

  const aktualizujHistorie = (operation, calculatedResult) => {
    setHistory((prev) => [
      ...prev,
      { a: Number(a), b: Number(b), operation, result: calculatedResult },
    ]);
  };

  const dodaj = () => {
    const wynik = Number(a) + Number(b);
    setResult(String(wynik));
    aktualizujHistorie("+", wynik);
  };

  const odejmij = () => {
    const wynik = Number(a) - Number(b);
    setResult(String(wynik));
    aktualizujHistorie("-", wynik);
  };

  const pomnoz = () => {
    const wynik = Number(a) * Number(b);
    setResult(String(wynik));
    aktualizujHistorie("*", wynik);
  };

  const podziel = () => {
    if (Number(b) === 0) {
      setResult("Nie można dzielić przez 0");
      return;
    }
    const wynik = Number(a) / Number(b);
    setResult(String(wynik));
    aktualizujHistorie("/", wynik);
  };

  const przywrocZHistorii = (index) => {
    const record = history[index];
    setA(String(record.a));
    setB(String(record.b));
    setResult(String(record.result));
    setHistory((prev) => prev.slice(0, index + 1));
  };

  return { history, dodaj, odejmij, pomnoz, podziel, przywrocZHistorii };
}
