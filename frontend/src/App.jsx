import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Homepage from "./landing-page/Home/Homepage";
import About from "./landing-page/About/About";
import Signup from "./landing-page/SignUp/Signup";

const App = () => {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Homepage />} />

        <Route path="/about" element={<About />} />

        <Route path="/signup" element={<Signup />} />

      </Routes>

    </BrowserRouter>
  );
};

export default App;