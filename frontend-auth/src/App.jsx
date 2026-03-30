import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Adm from "./pages/Adm";
import Contatos from "./pages/Contatos";
import PrivateRoute from "./routes/PrivateRoute";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/adm"
          element={
            <PrivateRoute>
              <Adm />
            </PrivateRoute>
          }
        />

        <Route path="/contatos" element={<Contatos />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;