function About() {
  return (
    <div className="about-page">
      <div className="about-container">
        <h1>About This Blog</h1>
        
        <section className="about-section">
          <h2>Welcome!</h2>
          <p>
            This is a modern blog application built with React, Vite, and Supabase. 
            It demonstrates full CRUD operations with a clean, responsive design.
          </p>
        </section>

        <section className="about-section">
          <h2>Features</h2>
          <ul className="features-list">
            <li>Create, read, update, and delete blog posts</li>
            <li>Comment on posts</li>
            <li>Responsive design for mobile and desktop</li>
            <li>Real-time database with Supabase</li>
            <li>Modern React with hooks</li>
            <li>Client-side routing with React Router</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>Technology Stack</h2>
          <div className="tech-stack">
            <div className="tech-item">
              <h3>Frontend</h3>
              <p>React + Vite</p>
            </div>
            <div className="tech-item">
              <h3>Backend</h3>
              <p>Supabase</p>
            </div>
            <div className="tech-item">
              <h3>Routing</h3>
              <p>React Router v6</p>
            </div>
            <div className="tech-item">
              <h3>Styling</h3>
              <p>CSS3</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Get Started</h2>
          <p>
            Feel free to explore the blog, create posts, and leave comments. 
            This application is designed to be a starting point for building 
            more complex web applications.
          </p>
        </section>
      </div>
    </div>
  );
}

export default About;