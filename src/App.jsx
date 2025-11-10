import React from "react";
import Hero from "./components/Hero";
import ContactForm from "./components/ContactForm";
import QuotesSection from "./components/QuotesSection";
import "./index.css";

export default function App() {
  return (
    <div className="app">
      <header className="site-header">
        <h1>Cancer Awareness & Support</h1>
      </header>

      <main>
        <Hero />
        <QuotesSection />
        <ContactForm />
      </main>

      <footer className="site-footer">
        <small>
          © {new Date().getFullYear()} Cancer Awareness & Support — Together We
          Fight 🙌
        </small>
      </footer>
    </div>
  );
}
