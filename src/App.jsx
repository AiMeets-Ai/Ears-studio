import { useMemo, useState } from "react";
import "./styles.css";

const starter = [
  { id: 1, type: "heading", text: "Build something extraordinary", color: "#ffffff", size: 42 },
  { id: 2, type: "text", text: "Your next big idea starts here.", color: "#aab5ca", size: 17 },
  { id: 3, type: "button", text: "Get started", color: "#ffffff", size: 15 }
];

export default function App() {
  const [project, setProject] = useState("AI MEETS");
  const [elements, setElements] = useState(starter);
  const [selected, setSelected] = useState(1);
  const [device, setDevice] = useState("desktop");

  const active = useMemo(
    () => elements.find(item => item.id === selected),
    [elements, selected]
  );

  function addElement(type) {
    const id = Math.max(0, ...elements.map(item => item.id)) + 1;
    const item = {
      id,
      type,
      text: type === "heading" ? "New heading" :
        type === "button" ? "New button" : "New text",
      color: "#ffffff",
      size: type === "heading" ? 32 : 16
    };
    setElements([...elements, item]);
    setSelected(id);
  }

  function updateElement(key, value) {
    setElements(items => items.map(item =>
      item.id === selected ? { ...item, [key]: value } : item
    ));
  }

  function removeElement() {
    setElements(items => items.filter(item => item.id !== selected));
    setSelected(null);
  }

  function renderElement(item) {
    const style = {
      color: item.color,
      fontSize: `${item.size}px`,
      margin: "16px 0"
    };

    if (item.type === "heading") return <h1 style={style}>{item.text}</h1>;

    if (item.type === "button") {
      return <button className="preview-button" style={style}>{item.text}</button>;
    }

    return <p style={style}>{item.text}</p>;
  }

  return (
    <main className="studio">
      <header className="studio-topbar">
        <div className="studio-brand">
          <span className="studio-symbol">∞</span>
          <div><strong>EARS</strong><small>STUDIO</small></div>
        </div>

        <div className="project-name">
          <span>PROJECT</span>
          <input value={project} onChange={e => setProject(e.target.value)} />
        </div>

        <div className="top-actions">
          <span className="save-status">● Saved locally</span>
          <button onClick={() => window.print()}>Export view</button>
        </div>
      </header>

      <div className="studio-layout">
        <aside className="studio-sidebar">
          <p className="section-label">WORKSPACE</p>
          <button className="nav-active">▦ Visual builder</button>
          <button onClick={() => addElement("heading")}>＋ Add heading</button>
          <button onClick={() => addElement("text")}>＋ Add text</button>
          <button onClick={() => addElement("button")}>＋ Add button</button>

          <div className="layer-heading">
            <p className="section-label">LAYERS</p>
            <span>{elements.length}</span>
          </div>

          {elements.map(item => (
            <button
              key={item.id}
              className={`layer ${selected === item.id ? "layer-selected" : ""}`}
              onClick={() => setSelected(item.id)}
            >
              <span>{item.type === "heading" ? "T" : item.type === "button" ? "▣" : "¶"}</span>
              {item.text}
            </button>
          ))}
        </aside>

        <section className="builder-area">
          <div className="builder-toolbar">
            <div>
              <strong>{project || "Untitled project"}</strong>
              <span> / Visual canvas</span>
            </div>

            <div className="device-controls">
              <button className={device === "desktop" ? "chosen" : ""} onClick={() => setDevice("desktop")}>Desktop</button>
              <button className={device === "mobile" ? "chosen" : ""} onClick={() => setDevice("mobile")}>Mobile</button>
            </div>
          </div>

          <div className="canvas-stage">
            <div className={`preview-canvas ${device}`}>
              <div className="canvas-brand">∞ <span>AI MEETS</span></div>

              {elements.map(item => (
                <div
                  key={item.id}
                  className={`canvas-element ${selected === item.id ? "element-selected" : ""}`}
                  onClick={() => setSelected(item.id)}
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

          {active ? (
            <>
              <h3>Element properties</h3>
              <label>Content</label>
              <textarea value={active.text} onChange={e => updateElement("text", e.target.value)} />

              <label>Text colour</label>
              <input type="color" value={active.color} onChange={e => updateElement("color", e.target.value)} />

              <label>Font size · {active.size}px</label>
              <input type="range" min="10" max="64" value={active.size} onChange={e => updateElement("size", Number(e.target.value))} />

              <button className="delete-element" onClick={removeElement}>Delete element</button>
            </>
          ) : (
            <p>Select an element on the canvas to edit it.</p>
          )}
        </aside>
      </div>
    </main>
  );
}