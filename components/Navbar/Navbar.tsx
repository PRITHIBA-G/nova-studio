
"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <a href="#" className="logo">
        nova<span>.</span>
      </a>

      <div className="nav-links">
        <a href="#services">Services</a>
        <a href="#work">Our Work</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#contact" className="nav-button">
        Let's Talk <ArrowUpRight size={17} />
      </a>

      <button
        className="mobile-menu"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
      >
        {open ? <X size={25} /> : <Menu size={25} />}
      </button>

      {open && (
        <div className="mobile-nav" id="mobile-navigation">
          <a href="#services" onClick={() => setOpen(false)}>Services</a>
          <a href="#work" onClick={() => setOpen(false)}>Our Work</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
          <a href="#contact" onClick={() => setOpen(false)}>
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </div>
      )}
    </nav>
  );
}
