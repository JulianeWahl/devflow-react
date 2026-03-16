export const codeExamples = {
  "App.tsx": `import { useState } from "react";
import { DevFlow } from "@devflow/ai";

export default function App() {
  const [devFlowCode, setCode] = useState("");

  const handleAICompletion = async () => {
    const suggestion = await DevFlow.complete(devFlowCode);
    setCode(suggestion);
  };

  return (
    <div className="app">
      <CodeEditor
        onChange={setCode}
        onAI={handleAICompletion}
      />
    </div>
  );
}
`,

  "Hero.tsx": `import { useState, useEffect } from "react";
import { DevFlow } from "@devflow/ai";

export default function Hero() {
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsTyping(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleAISuggestion = async () => {
    const suggestion = await DevFlow.suggest("hero component");
    return suggestion;
  };

  return (
    <section className="hero">
      <h1 className="text-4xl font-bold">
        {isTyping ? "AI-Powered Development" : "Loading..."}
      </h1>

      <button onClick={handleAISuggestion}>
        Get AI Suggestion
      </button>
    </section>
  );
}
`,

  "Navbar.tsx": `import { useState } from "react";
import { DevFlow } from "@devflow/ai";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = async () => {
    const results = await DevFlow.search(searchQuery);
    return results;
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h2>DevFlow AI</h2>
      </div>

      <div className="nav-search">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search code..."
        />
        <button onClick={handleSearch}>
          Search
        </button>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>
    </nav>
  );
}
`
};

export const floatingCards = {
  "App.tsx": {
    bgColor: "bg-violet-500/20",
    iconColor: "text-violet-400",
    textColor: "text-violet-200",
    contentColor: "text-violet-300",
    icon: "AI",
    title: "Smart Completion",
    content: "AI-powered code suggestions in real-time"
  },

  "Hero.tsx": {
    bgColor: "bg-violet-500/20",
    iconColor: "text-violet-400",
    textColor: "text-violet-200",
    contentColor: "text-violet-300",
    icon: "⚡",
    title: "Auto Animation",
    content: "Dynamic typing effects generated automatically"
  },

  "Navbar.tsx": {
    bgColor: "bg-fuchsia-500/20",
    iconColor: "text-fuchsia-400",
    textColor: "text-fuchsia-200",
    contentColor: "text-fuchsia-300",
    icon: "🔍",
    title: "Smart Search",
    content: "Intelligent code search across your project"
  }
};
