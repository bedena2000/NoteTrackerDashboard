import { Routes, Route } from "react-router-dom";
import { Dashboard } from "./pages/dashboard";
import { Header } from "./components/header";
import { ThemeProvider } from "./components/theme/ThemeToggle";
import { Create } from "./pages/create";

export default function App() {
  return (
    <ThemeProvider>
      <div className="text-white font-momo bg--color-1 min-h-screen grid grid-cols-12">
        <Header classNames="col-span-2" />

        <div className="col-span-10">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create" element={<Create />} />
          </Routes>
        </div>
      </div>
    </ThemeProvider>
  );
}
