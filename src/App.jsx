
import { useEffect, useMemo, useState } from "react";
import "./styles.css";

const initialFiles = [
  {
    name: "index.html",
    language: "html",
    content: `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>New EARS Project</title>
</head>
<body>
<div id="root"></div>
<script type="module" src="/src/main.jsx"></script>
</body>
</html>`
  },
  {
    name: "src/App.jsx",
    language: "jsx",
    content: `export default function App() {
  return (
    <main style={{ padding: 48, fontFamily: "Arial" }}>
      <p>YOUR FIRST BUILD</p>
      <h1>Your next big idea starts here.</h1>
      <p>Edit this file or ask EARS AI to help you build.</p>
    </main>
  );
}`
  },
  {
    name: "src/styles.css",
    language: "css",
    content: `:root { font-family: Inter, Arial, sans-serif; color: #f5f7ff; background: #090d18; }
body { margin: 0; }`
  }
];

const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export default function App() {
  const [files, setFiles] = useState(() => {
    try {
      const saved = localStorage.getItem("ears-studio-files-v1");
      return saved ? JSON.parse(saved) : initialFiles;
    } catch {
      return initialFiles;
    }
  });

  const [activeFile, setActiveFile] = useState("src/App.jsx");
  const [prompt, setPrompt] = useState("");
  const [notice, setNotice] = useState("Workspace ready.");
  const [busy, setBusy] = useState(false);
  const [previewKey, setPreviewKey] = useState(0);

  useEffect(() => {
    localStorage.setItem("ears-studio-files-v1", JSON.stringify(files));
  }, [files]);

  const currentFile = useMemo(
    () => files.find(file => file.name === activeFile) || files[0],
    [files, activeFile]
  );

  function updateCurrentFile(content) {
    setFiles(current =>
      current.map(file =>
        file.name === activeFile ? { ...file, content } : file
      )
    );
    setNotice("Changes saved locally.");
  }

  function addFile() {
    const raw = window.prompt("New file path (example: src/components/Header.jsx)");
    if (!raw) return;

    const name = raw.trim().replace(/^\/+/, "");

    if (!name || files.some(file => file.name === name)) {
      setNotice("Invalid or existing filename.");
      return;
    }

    const extension = name.split(".").pop().toLowerCase();

    const language = {
      jsx: "jsx",
      js: "javascript",
      ts: "typescript",
      tsx: "tsx",
      css: "css",
      html: "html",
      json: "json",
      md: "markdown"
    }[extension] || "text";

    setFiles(current => [
      ...current,
      { name, language, content: "" }
    ]);

    setActiveFile(name);
    setNotice(`Created ${name}.`);
  }

  function deleteFile() {
    if (!currentFile || files.length === 1) return;
    if (!window.confirm(`Delete ${currentFile.name}?`)) return;

    const next = files.filter(file => file.name !== currentFile.name);

    setFiles(next);
    setActiveFile(next[0].name);
    setNotice("File deleted.");
  }

  async function generate() {
    if (!prompt.trim() || busy) return;

    setBusy(true);
    setNotice("EARS AI is preparing your changes...");

    try {
      const response = await fetch(
        `${API_BASE}/api/ai/generate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            prompt: prompt.trim(),
            files
          })
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || `AI request failed (${response.status}).`);
      }

      if (!Array.isArray(data.files) || !data.files.length) {
        throw new Error("AI returned no project files.");
      }

      setFiles(data.files.map(file => ({
        name: file.name,
        language: file.type || file.name.split(".").pop() || "text",
        content: file.content || ""
      })));

      setActiveFile(data.files[0].name);
      setPrompt("");
      setPreviewKey(key => key + 1);
      setNotice(data.message || "Project changes generated.");

    } catch (error) {
      setNotice(error.message || "Could not reach the AI service.");
    } finally {
      setBusy(false);
    }
  }

  function downloadProject() {
    const payload = files
      .map(file => `===== ${file.name} =====\n${file.content}`)
      .join("\n\n");

    const blob = new Blob(
      [payload],
      { type: "text/plain;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "ears-project-source.txt";
    anchor.click();

    URL.revokeObjectURL(url);
    setNotice("Project source downloaded.");
  }

  function resetWorkspace() {
    if (!window.confirm("Reset this browser workspace to the starter project?")) return;

    setFiles(initialFiles);
    setActiveFile("src/App.jsx");
    setNotice("Starter workspace restored.");
  }

  return (
    <main className="ears-shell">
      <header className="topbar">
        <a className="brand" href="#">
          <span className="brand-mark">∞</span>
          <span className="brand-name">
            EARS<span>STUDIO</span>
          </span>
        </a>

        <div className="topbar-center">
          <span className="live-dot" />
          BUILD ENVIRONMENT
        </div>

        <div className="topbar-actions">
          <button className="quiet-button" onClick={downloadProject}>
            Export source
          </button>

          <button
            className="primary-small"
            onClick={() => setPreviewKey(key => key + 1)}
          >
            Refresh preview
          </button>
        </div>
      </header>

      <section className="hero">
        <div>
          <div className="eyebrow">
            <span />
            YOUR IDEAS. ENGINEERED.
          </div>

          <h1>
            Make something
            <br />
            <em>extraordinary.</em>
          </h1>

          <p className="hero-copy">
            A command centre for turning ambitious ideas into real software.
          </p>
        </div>

        <div className="hero-orbit" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit-core">∞</div>
          <i className="orbit-point point-one" />
          <i className="orbit-point point-two" />
        </div>
      </section>

      <section className="workbench">
        <aside className="panel file-panel">
          <div className="panel-heading">
            <div>
              <span className="panel-kicker">PROJECT</span>
              <h2>Explorer</h2>
            </div>

            <button className="icon-button" title="Add file" onClick={addFile}>
              ＋
            </button>
          </div>

          <div className="project-label">
            <span className="folder-icon">▾</span>
            EARS PROJECT
          </div>

          <div className="file-list">
            {files.map(file => (
              <button
                key={file.name}
                className={`file-row ${activeFile === file.name ? "selected" : ""}`}
                onClick={() => setActiveFile(file.name)}
              >
                <span className="file-type">
                  {file.name.split(".").pop().toUpperCase().slice(0, 3)}
                </span>
                <span>{file.name}</span>
              </button>
            ))}
          </div>

          <div className="file-panel-bottom">
            <button className="text-action" onClick={deleteFile}>
              Delete selected file
            </button>

            <button className="text-action" onClick={resetWorkspace}>
              Reset workspace
            </button>
          </div>
        </aside>

        <section className="panel editor-panel">
          <div className="panel-heading editor-toolbar">
            <div className="tab-title">
              <span className="file-type">
                {(currentFile?.language || "TXT").toUpperCase().slice(0, 3)}
              </span>
              {currentFile?.name || "No file selected"}
            </div>

            <span className="editor-state">LOCAL WORKSPACE</span>
          </div>

          <textarea
            className="code-editor"
            aria-label="Code editor"
            spellCheck="false"
            value={currentFile?.content || ""}
            onChange={event => updateCurrentFile(event.target.value)}
          />

          <div className="editor-footer">
            <span>Changes save automatically</span>
            <span>{currentFile?.content.length || 0} characters</span>
          </div>
        </section>
      </section>
    </main>
  );
}
