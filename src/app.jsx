import { Routes, Route } from "react-router-dom";

import Home from "./components/home";
import Cv_Form from "./components/cv_form";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cv_form" element={<Cv_Form />} />
    </Routes>
  );
}

export default App;