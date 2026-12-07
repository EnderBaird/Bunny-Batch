import Home from "./pages/Home";
import "./App.css";
import Nav from "./components/Nav";
import { Route, Routes } from "react-router-dom";
import Animals from "./pages/Animals";

function App() {
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-[var(--background)] text-[var(--text)]">
      <main className="min-h-0 flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/animals" element={<Animals />} />
        </Routes>
      </main>

      <Nav />
    </div>
  );
}

export default App;
