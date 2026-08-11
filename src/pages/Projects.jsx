
import projects from "../data/projects";

function Projects() {
  return (
    <section className="page-section">
      <div className="page-container">
        <div className="section-intro">
          <div>
            <p className="section-label">MY WORK</p>

            <h1>
              Projects I've
              <em> built.</em>
            </h1>
          </div>

          <p>
            A selection of projects I've built across AI applications,
            web development, Java, and C++, combining programming
            fundamentals with practical problem-solving.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-header">
                <span className="project-category">
                  {project.category}
                </span>

                <span className="project-number">
                  {String(project.id).padStart(2, "0")}
                </span>
              </div>

              <div className="project-body">
                <h2>{project.title}</h2>

                <p>{project.description}</p>

                <div className="tech-list">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>

              {(project.github || project.demo) && (
                <div className="project-footer">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                      <span>↗</span>
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo
                      <span>↗</span>
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;

