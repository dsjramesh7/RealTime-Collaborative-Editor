import "./App.css";
import { Editor } from "@monaco-editor/react";
function App() {
  return (
    <main className="h-screen w-full bg-gray-950 flex gap-4 p-4">
      <aside className="h-full w-1/4 rounded-lg bg-amber-50"></aside>
      <section className="h-full w-3/4 rounded-lg bg-neutral-800 overflow-hidden">
        <Editor
          height="100%"
          defaultLanguage="javascript"
          defaultValue="// Code it Hokage"
          theme="vs-dark"
        />
      </section>
    </main>
  );
}
export default App;
