
import { useState } from "react";
import "./styles.css";

export default function App() {
  const [screen, setScreen] = useState("home");
  const [projectName, setProjectName] = useState("Untitled project");
  const [elements, setElements] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [device, setDevice] = useState("desktop");

  const selected = elements.find(item => item.id === selectedId);

  function createProject() {
    setProjectName("Untitled project");
    setElements([]);
    setSelectedId(null);
    setScreen("builder");
  }

  function addElement(type) {
    const id = Date.now();

    const item = {
      id,
      type,
      text:
        type === "heading"
          ? "Your heading"
          : type === "button"
          ? "Get started"
          : "Add your text",
      color: "#ffffff",
      size: type === "heading" ? 40 : 16
    };

    setElements(current => [...current, item]);
    setSelectedId(id);
  }

  function updateSelected(key, value) {
    setElements(current =>
      current.map(item =>
        item.id === selectedId
          ? { ...item, [key]: value }
          : item
      )
    );
  }

  function deleteSelected() {
    setElements(current =>
      current.filter(item => item.id !== selectedId)
    );
    setSelectedId(null);
  }

  function renderElement(item) {
    const style = {
      color: item.color,
      fontSize: `${item.size}px`
    };

    if (item.type === "heading") {
      return <h1 style={style}>{item.text}</h1>;
    }

    if (item.type === "button") {
      return (
        <button className="preview-button" style={style}>
          {item.text}
        </button>
      );
    }

    return <p style={style}>{item.text}</p>;
  }

  if (screen === "home") {
    return (
      <main className="public-site">
        <header className="public-header">
          <a className="brand" href="#home">
            <span className="brand-mark">∞</span>
            <span className="brand-name">
              <strong>EARS</strong>
              <small>STUDIO</small>
            </span>
          </a>

          <nav>
            <a href="#features">Features</a>
            <a href="#about">About</a>
          </nav>

          <button
            className="button button-outline"
            onClick={createProject}
          >
            Open Studio
          </button>
        </header>

        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">
              THE CREATIVE ENGINE FOR THE WEB
            </span>

            <h1>
              Build websites.
              <br />
              <span>Build applications.</span>
              <br />
              Build beyond.
            </h1>

            <p>
              Design, develop and create powerful digital experiences
              with EARS Studio. Your ideas deserve more than templates.
            </p>

            <div className="hero-buttons">
              <button
                className="button button-primary"
                onClick={createProject}
              >
                Start building ↗
              </button>

              <a className="learn-link" href="#features">
                Explore the studio ↓
              </a>
            </div>

            <div className="hero-caption">
              YOUR IDEAS. YOUR CREATIONS. YOUR STUDIO.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />

            <div className="visual-core">
              <span>∞</span>
              <strong>EARS</strong>
              <small>STUDIO</small>
            </div>

            <div className="visual-tag tag-one">
              DESIGN <b>01</b>
            </div>

            <div className="visual-tag tag-two">
              DEVELOP <b>02</b>
            </div>
          </div>
        </section>

        <section className="features" id="features">
          <div className="section-heading">
            <span className="eyebrow">ONE CREATIVE WORKSPACE</span>
            <h2>Everything you need to build.</h2>
            <p>
              Start with an idea. Shape it, develop it and prepare it
              for the world.
            </p>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <span className="feature-number">01</span>
              <div className="feature-icon">◇</div>
              <h3>Visual builder</h3>
              <p>
                Create page layouts and shape the look and feel
                of your digital projects.
              </p>
            </article>

            <article className="feature-card">
              <span className="feature-number">02</span>
              <div className="feature-icon">⌘</div>
              <h3>Development tools</h3>
              <p>
                Build the interfaces and functionality behind
                your websites and applications.
              </p>
            </article>

            <article className="feature-card">
              <span className="feature-number">03</span>
              <div className="feature-icon">↗</div>
              <h3>Bring ideas to life</h3>
              <p>
                Work towards testing, publishing and launching
                your own digital products.
              </p>
            </article>
          </div>
        </section>

        <section className="about-section" id="about">
          <div>
            <span className="eyebrow">THIS IS YOUR SPACE</span>
            <h2>What will you create?</h2>
            <p>
              EARS Studio is a creative environment for people
              who want to build websites and applications.
            </p>
          </div>

          <button
            className="button button-primary"
            onClick={createProject}
          >
            Enter EARS Studio ↗
          </button>
        </section>

        <footer className="public-footer">
          <span className="footer-brand">∞ EARS STUDIO</span>
          <span>Build beyond the ordinary.</span>
          <span>© {new Date().getFullYear()} EARS Studio</span>
        </footer>
      </main>
    );
  }

  return (
    <main className="studio">
      <header className="studio-topbar">
        <button
          className="studio-brand"
          onClick={() => setScreen("home")}
        >
          <span className="studio-symbol">∞</span>
          <span>
            <strong>EARS</strong>
            <small>STUDIO</small>
          </span>
        </button>

        <div className="project-name">
          <span>YOUR PROJECT</span>
          <input
            aria-label="Project name"
            value={projectName}
            onChange={event => setProjectName(event.target.value)}
          />
        </div>

        <div className="top-actions">
          <span className="save-status">● Local session</span>
          <button onClick={() => window.print()}>
            Export view
          </button>
          <button onClick={() => setScreen("home")}>
            Home
          </button>
        </div>
      </header>

      <div className="studio-layout">
        <aside className="studio-sidebar">
          <p className="section-label">BUILD</p>

          <button className="nav-active">
            ▦ Visual builder
          </button>

          <button onClick={() => addElement("heading")}>
            ＋ Add heading
          </button>

          <button onClick={() => addElement("text")}>
            ＋ Add text
          </button>

          <button onClick={() => addElement("button")}>
            ＋ Add button
          </button>

          <div className="layer-heading">
            <p className="section-label">LAYERS</p>
            <span>{elements.length}</span>
          </div>

          {elements.map(item => (
            <button
              key={item.id}
              className={`layer ${
                selectedId === item.id ? "layer-selected" : ""
              }`}
              onClick={() => setSelectedId(item.id)}
            >
              <span>
                {item.type === "heading"
                  ? "T"
                  : item.type === "button"
                  ? "▣"
                  : "¶"}
              </span>
              {item.text}
            </button>
          ))}
        </aside>

        <section className="builder-area">
          <div className="builder-toolbar">
            <div>
              <strong>{projectName || "Untitled project"}</strong>
              <span> / Visual canvas</span>
            </div>

            <div className="device-controls">
              <button
                className={device === "desktop" ? "chosen" : ""}
                onClick={() => setDevice("desktop")}
              >
                Desktop
              </button>

              <button
                className={device === "mobile" ? "chosen" : ""}
                onClick={() => setDevice("mobile")}
              >
                Mobile
              </button>
            </div>
          </div>

          <div className="canvas-stage">
            <div className={`preview-canvas ${device}`}>
              {elements.length === 0 && (
                <div className="canvas-placeholder">
                  <span className="placeholder-mark">∞</span>
                  <h2>Your canvas is ready.</h2>
                  <p>
                    Add a heading, text or button to begin
                    building your project.
                  </p>

                  <button
                    className="button button-primary"
                    onClick={() => addElement("heading")}
                  >
                    ＋ Add your first element
                  </button>
                </div>
              )}

              {elements.map(item => (
                <div
                  key={item.id}
                  className={`canvas-element ${
                    selectedId === item.id ? "element-selected" : ""
                  }`}
                  onClick={() => setSelectedId(item.id)}
                >
                  {renderElement(item)}
                </div>
              ))}
            </div>
          </div>

          <footer className="canvas-footer">
            <span>Visual canvas · {device}</span>
            <span>{elements.length} elements</span>
          </footer>
        </section>

        <aside className="properties-panel">
          <p className="section-label">INSPECTOR</p>

          {selected ? (
            <>
              <h3>Element properties</h3>

              <label>Content</label>
              <textarea
                value={selected.text}
                onChange={event =>
                  updateSelected("text", event.target.value)
                }
              />

              <label>Text colour</label>
              <input
                type="color"
                value={selected.color}
                onChange={event =>
                  updateSelected("color", event.target.value)
                }
              />

              <label>Font size: {selected.size}px</label>
              <input
                type="range"
                min="10"
                max="64"
                value={selected.size}
                onChange={event =>
                  updateSelected("size", Number(event.target.value))
                }
              />

              <button
                className="delete-element"
                onClick={deleteSelected}
              >
                Delete element
              </button>
            </>
          ) : (
            <p className="inspector-empty">
              Select an element on the canvas to edit it.
            </p>
          )}
        </aside>
      </div>
    </main>
  );
}
