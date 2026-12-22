import { FontProvider } from "./components/FontProvider";
import AppHeader from "./components/AppHeader";
import AppCalculator from "./components/AppCalculator";
import "./App.css";

function App() {
  return (
    <FontProvider>
      <AppHeader author="Alan Toporek" />
      <main>
        <AppCalculator />
      </main>
    </FontProvider>
  );
}

export default App;
