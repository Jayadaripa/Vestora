import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Homepage from "./landing-page/Home/Homepage";
import About from "./landing-page/About/About";
import Signup from "./landing-page/SignUp/Signup";
import Support from "./landing-page/Support/Support";
import Pricing from "./landing-page/Pricing/Pricing";

const App = () => {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Homepage />} />

        <Route path="/about" element={<About />} />

        <Route path="/support" element={<Support />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/pricing" element={<Pricing />} />

      </Routes>

    </BrowserRouter>
  );
};

export default App;