
import React from "react";
import Header from "./components/Header";
import Testimonials from "./components/Testimonials";

export default function App() {
  return (
    <div className="app">
      {/* top header / hero section */}
      <Header />

      {/* testimonials / client speak section */}
      <main className="container">
        <Testimonials />
      </main>
    </div>
  );
}
