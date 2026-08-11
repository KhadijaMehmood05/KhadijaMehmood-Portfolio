
function About() {
  return (
    <section className="page-section">
      <div className="page-container">
        <div className="section-intro about-intro">
          <div>
            <p className="section-label">ABOUT ME</p>

            <h1>
              Curious about
              <em> technology.</em>
            </h1>
          </div>

          <p>
            I'm a Computer Science student who enjoys learning how
            technology can solve real-world problems and turning
            ideas into practical software solutions.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-story">
            <p className="big-statement">
              I don't just want to learn technology.
              <br />
              I want to <em>build with it.</em>
            </p>

            <p>
              My development journey has given me experience across
              web development, programming, object-oriented
              programming, databases, APIs, software engineering,
              and problem-solving.
            </p>

            <p>
              I also enjoy working with AI in my projects, exploring
              how intelligent features can make software more useful
              and effective. I use UML diagrams to plan and understand
              software systems before turning ideas into working
              applications.
            </p>

            <p>
              I enjoy working on projects that allow me to learn
              something new, solve meaningful problems, and turn an
              idea into something people can actually use.
            </p>
          </div>

          <div className="skills-box">
            <h2>Technical Skills</h2>

            <div className="skills-list">
              <span>Web Development</span>
              <span>Java</span>
              <span>C++</span>
              <span>JavaScript</span>
              <span>React</span>
              <span>HTML</span>
              <span>CSS</span>
              <span>AI & LLMs</span>
              <span>APIs</span>
              <span>Databases</span>
              <span>SQL</span>
              <span>Git & GitHub</span>
              <span>OOP</span>
              <span>UML</span>
              <span>Software Engineering</span>
              <span>Problem Solving</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

