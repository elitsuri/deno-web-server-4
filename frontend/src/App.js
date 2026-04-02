import React from "react";
import "./styles.css";

export default function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>deno-web-server</h1>
        <p>Deno Web Server: Secure web server built with Deno, Oak, and PostgreSQL</p>
      </header>
      <main>
        <p>This project uses React for the frontend and connects to a backend API.</p>
      </main>
    </div>
  );
}
