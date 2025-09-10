import React from "react";
import Navebar from "./Component/Navebar";
import Footer from "./Component/Footer";
import Hero from "./Component/Hero";
import Contact from "./Component/Contact ";

const App = () => {
  return (
    <div className="main">
      <Navebar />
      <Hero />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
