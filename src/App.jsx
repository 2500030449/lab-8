import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={theme}>
      <h1>React Context Theme Toggle</h1>

      <ThemeToggle />
    </div>
  );
}

export default App;