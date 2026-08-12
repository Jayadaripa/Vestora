import React from "react";
import { Routes, Route } from "react-router-dom";

import Homepage from "./landing-page/Home/Homepage";
import About from "./landing-page/About/About";

const App = () => {
  return (
    <Routes>

      {/* Home Page */}
      <Route path="/" element={<Homepage />} />

      {/* About Page */}
      <Route path="/about" element={<About />} />

    </Routes>
  );
};

export default App;