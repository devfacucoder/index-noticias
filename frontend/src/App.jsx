import "./App.css";
import CardArticle from "./components/layout/CardArticle";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import { createContext } from "react";
import { useMedios } from "./hooks/useMedios";
export const mediosContext = createContext();
import Header from "./components/ui/Header";
import Panel from "./pages/Panel";
function App() {
  const { medios } = useMedios();

  return (
    <mediosContext.Provider value={medios}>
      <div className="bg-gray-950 w-full  min-h-screen flex flex-col items-center justify-start">
        <Header />
        <main className="min-h-[300px] w-full py-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/panel" element={<Panel />} />
          </Routes>
        </main>
      </div>
    </mediosContext.Provider>
  );
}

export default App;
