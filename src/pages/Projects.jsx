import "./Projects.css";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

function Projects() {

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  const [search, setSearch] = useState("");
  const [tech, setTech] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    techStack: "",
    githubLink: "",
    liveDemo: ""
  });

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  // ================= FETCH =================
  const fetchProjects = () => {
    let url = "http://localhost:8080/api/projects?";
    if (search) url += `search=${search}&`;
    if (tech) url += `tech=${tech}`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        setProjects(data);
        setLoading(false);
      })
      .catch(() => toast.error("Failed to fetch ❌"));
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    const delay = setTimeout(fetchProjects, 400);
    return () => clearTimeout(delay);
  }, [search, tech]);

  // ================= DELETE =================
  const handleDelete = async (id) => {
    await fetch(`http://localhost:8080/api/projects/${id}`, {
      method: "DELETE"
    });
    toast.success("Deleted ✅");
    fetchProjects();
  };

  // ================= EDIT =================
  const handleEdit = (p) => {
    setIsEdit(true);
    setEditId(p.id);
    setShowModal(true);

    setFormData({
      title: p.title,
      description: p.description,
      techStack: p.techStack,
      githubLink: p.githubLink,
      liveDemo: p.liveDemo
    });

    setPreview(p.imageUrl);
  };

  // ================= INPUT =================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ================= FILE =================
  const handleFile = (file) => {
    setFile(file);
    setPreview(URL.createObjectURL(file));
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEdit) {
        await fetch(`http://localhost:8080/api/projects/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        });

        toast.success("Updated ✏️");
      } else {
        const data = new FormData();
        data.append(
          "project",
          new Blob([JSON.stringify(formData)], { type: "application/json" })
        );
        data.append("file", file);

        await fetch("http://localhost:8080/api/projects/upload-image", {
          method: "POST",
          body: data
        });

        toast.success("Added 🚀");
      }

      setShowModal(false);
      setIsEdit(false);
      setEditId(null);
      setFile(null);
      setPreview(null);

      setFormData({
        title: "",
        description: "",
        techStack: "",
        githubLink: "",
        liveDemo: ""
      });

      fetchProjects();

    } catch {
      toast.error("Error ❌");
    }
  };

  if (loading) return <h2 className="loading">Loading...</h2>;

  return (
    <div className="projects-container">

      <h1 className="title">💼 Projects</h1>

      {/* SEARCH */}
      <div className="filters">
        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={tech} onChange={(e) => setTech(e.target.value)}>
          <option value="">All</option>
          <option>React</option>
          <option>Java</option>
          <option>Spring Boot</option>
        </select>
      </div>

      {/* GRID */}
      <div className="projects-grid">
        {projects.map((p) => (
          <div className="project-card" key={p.id}>

            <div className="image-container">
              <img src={p.imageUrl} alt="project" />

              <div className="overlay">
                <a href={p.githubLink}>GitHub</a>
                <a href={p.liveDemo}>Live</a>
              </div>
            </div>

            <div className="card-content">
              <h2>{p.title}</h2>
              <p>{p.description}</p>

              <span className="tech">{p.techStack}</span>

              <div className="actions">
                <button onClick={() => handleEdit(p)} className="edit-btn">
                  Edit
                </button>

                <button onClick={() => handleDelete(p.id)} className="delete-btn">
                  Delete
                </button>
              </div>

            </div>

          </div>
        ))}
      </div>

      <button className="add-btn" onClick={() => setShowModal(true)}>
        + Add Project
      </button>

      {/* MODAL */}
      {showModal && (
        <div className="modal">
          <div className="modal-content">

            <h2>{isEdit ? "Edit Project" : "Add Project"}</h2>

            <form onSubmit={handleSubmit} className="form">

              <div className="form-group">
                <label>Project Title</label>
                <input name="title" value={formData.title} onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label>Description</label>
                <input name="description" value={formData.description} onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label>Tech Stack</label>
                <input name="techStack" value={formData.techStack} onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>GitHub Link</label>
                <input name="githubLink" value={formData.githubLink} onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>Live Demo</label>
                <input name="liveDemo" value={formData.liveDemo} onChange={handleChange} />
              </div>

              {!isEdit && (
                <div className="form-group">
                  <label>Upload Image</label>
                  <input type="file" onChange={(e) => handleFile(e.target.files[0])} required />
                </div>
              )}

              {preview && <img src={preview} className="preview-img" />}

              <div className="modal-buttons">
                <button type="submit">{isEdit ? "Update" : "Add"}</button>
                <button type="button" onClick={() => setShowModal(false)}>Cancel</button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default Projects;