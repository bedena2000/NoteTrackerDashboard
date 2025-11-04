import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Dashboard } from "./pages/dashboard";
import { Header } from "./components/header";

export default function App() {
  return (
    <div className="bg-1 min-h-screen grid grid-cols-4">
      <Header classNames="col-span-1" />

      <div className="col-span-3">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Dashboard />} />
          </Routes>
        </BrowserRouter>
      </div>
    </div>
  );
}
