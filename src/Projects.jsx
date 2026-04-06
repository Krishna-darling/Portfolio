function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      desc: "React + Spring Boot full stack app",
      github: "#",
      live: "#"
    },
    {
      title: "Job Application System",
      desc: "Full stack web app with backend",
      github: "#",
      live: "#"
    },
    {
      title: "Ocean Concepts",
      desc: "Interactive UI project",
      github: "#",
      live: "#"
    }
  ];

  return (
    <div className="page">
      <h1>Projects</h1>

      <div className="projects-grid">
        {projects.map((p, index) => (
          <div key={index} className="project-card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>

            <div className="project-buttons">
              <a href={p.github}>GitHub</a>
              <a href={p.live}>Live</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;