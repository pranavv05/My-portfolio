import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <nav>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section id="home">
          <h1>Welcome to My Portfolio</h1>
          <p>This is a sample paragraph with <em>italic text</em> to demonstrate the styling.</p>
        </section>

        <section id="about">
          <h2>About Me</h2>
          <p>This section will contain information about you, your skills, and your experience.</p>
        </section>

        <section id="projects">
          <h2>My Projects</h2>
          <p>Here you can showcase your projects with descriptions and links.</p>
        </section>

        <section id="contact">
          <h2>Contact Me</h2>
          <p>Include your contact information or a contact form here.</p>
        </section>
      </main>

      <footer>
        <p>&copy; 2025 My Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;