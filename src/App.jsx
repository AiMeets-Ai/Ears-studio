import { useState } from "react";

const starterFiles = [
  {
    name: "index.html",
    content: `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>EARS Studio</title>
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
</body>
</html>`
  },
  {
    name: "src/App.jsx",
    content: `import { useState } from "react";\n\nexport default function App() {\n  return <h1>EARS Studio</h1>;\n}`
  }
];

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [activeFile, setActiveFile] = useState("App.jsx");
  const [files, setFiles] = useState(starterFiles);
  const [message, setMessage] = useState("Welcome to EARS Studio.");

  const currentFile = files.find(file => file.name === activeFile);

  function updateFile(value) {
    setFiles(previous =>
      previous.map(file =>
        file.name === activeFile ? { ...file, content: value } : file
      )
    );
  }

  async function generate() {
    if (!prompt.trim()) return;

    setMessage("Connecting to the AI service...");

    try {
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, files })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Generation failed.");
      }

      if (Array.isArray(data.files)) {
        setFiles(data.files);
      }

      setMessage(data.message || "Generation completed.");
      setPrompt("");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main className="studio">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">∞</span>
          <span>EARS STUDIO</span>
        </div>
        <span className="status">DEVELOPMENT WORKSPACE</span>
      </header>

      <section className="welcome">
        <p className="eyebrow">THE NEXT GENERATION OF DEVELOPMENT</p>
        <h1>Build without limits.</h1>
        <p>Describe your idea. EARS Studio helps turn it into an application.</p>
      </section>

      <section className="workspace">
        <aside className="sidebar">
          <h3>PROJECT FILES</h3>
          {files.map(file => (
            <button
              key={file.name}
              className={activeFile === file.name ? "file active" : "file"}
              onClick={() => setActiveFile(file.name)}
            >
              {file.name}
            </button>
          ))}
        </aside>

        <section className="editor">
          <div className="editor-heading">
            <span>{activeFile}</span>
            <span>EDITOR</span>
          </div>
          <textarea
            value={currentFile?.content || ""}
            onChange={event => updateFile(event.target.value)}
            spellCheck="false"
          />
        </section>

        <section className="preview">
          <div className="editor-heading">
            <span>PREVIEW</span>
            <span>LIVE WORKSPACE</span>
          </div>
          <div className="preview-content">
            <div className="preview-symbol">∞</div>
            <h2>EARS Studio</h2>
            <p>Your ideas start here.</p>
          </div>
        </section>
      </section>

      <section className="ai-panel">
        <h2>AI BUILD ASSISTANT</h2>
        <textarea
          value={prompt}
          onChange={event => setPrompt(event.target.value)}
          placeholder="Describe what you want to build..."
        />
        <button onClick={generate}>Generate with AI</button>
        <p className="message">{message}</p>
      </section>
    </main>
  );
}