
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home">
      <div className="home-container">
        <div className="home-content">
          <div className="eyebrow">
            <span></span>
            COMPUTER SCIENCE STUDENT & DEVELOPER
          </div>

          <h1>
            I build
            <em> digital experiences</em>
            <br />
            with code.
          </h1>

          <p className="hero-text">
            I'm Khadija, a Computer Science student and developer passionate about building modern websites, practical applications, and creative software solutions. I work with web technologies, Java, and C++, and incorporate AI into my projects to create smarter and more useful solutions.
          </p>

          <div className="hero-actions">
            <Link to="/projects" className="primary-btn">
              View My Work
              <span>↗</span>
            </Link>

            <Link to="/contact" className="secondary-btn">
              Let's Connect
            </Link>
          </div>
        </div>

        <div className="hero-art">
          <div className="hero-circle"></div>

          <div className="code-window">
            <div className="window-bar">
              <i></i>
              <i></i>
              <i></i>
            </div>

            <div className="code-lines">
              <p>
                <b>developer</b> = {"{"}
              </p>

              <p className="indent">
                name = <span>"Khadija"</span>;
              </p>

              <p className="indent">
                roles = [
              </p>

              <p className="indent-2">
                <span>"Web Developer"</span>,
              </p>

              <p className="indent-2">
                <span>"Java Developer"</span>,
              </p>

              <p className="indent-2">
                <span>"C++ Developer"</span>
              </p>

              <p className="indent">];</p>

              <p>{"}"}</p>
            </div>
          </div>

          <div className="floating-card">
            <strong>3</strong>
            <span>Development Areas</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;

