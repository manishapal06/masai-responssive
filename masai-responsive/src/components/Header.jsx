
import React from "react";

export default function Header() {
  return (
    <header className="site-header">
      {/* small brand on the left */}
      <div className="brand">masai</div>

      {/* page title and short description */}
      <div className="hero">
        <h1>Overview</h1>
        <p className="desc">
          This assignment focuses on creating a responsive UI using React and
          responsive CSS. Resize the browser to see the layout adapt.
        </p>
      </div>
    </header>
  );
}
