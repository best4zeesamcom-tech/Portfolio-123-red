import React from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import Services from './components/Services';
import Education from './components/Education';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <Home />
      <Services />
      <Education />
      <Testimonials />
      <Contact />
      <Footer  />
    </>
  );
}

export default App;
