import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./components/home";
import Cv_Form from "./components/cv_form";

function App() {
  const [cvData, setCvData] = useState(null);

  return (
    <Routes>
      <Route path="/" element={<Home cvData={cvData} />} />
      <Route path="/cv_form" element={<Cv_Form cvData={cvData} setCvData={setCvData} />} />
    </Routes>
  );
}

export default App;