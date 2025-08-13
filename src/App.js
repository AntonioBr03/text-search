import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";

const texts = [
  "understanding something that goes beyond the understandable belief rooted in us",
  "this is the second text as nothing is coming to mind",
  "and this is the third now",
  "going strong with the fourth text and this is where we draw the line",
];

function App() {
  const [query, setQuery] = useState("");

  const getSearchedText = (text, highlight) => {
    if (!highlight.trim()) return text;

    const parts = text.split(new RegExp(`(${highlight})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === highlight.toLowerCase() ? (
        <span key={i} className="highlight">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  const filteredText = texts.filter((text) =>
    text.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="App">
      <h1>Text Search</h1>
      <input
        type="text"
        placeholder="Search for anything"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul>
        {filteredText.map((text, index) => (
          <li key={index}>{getSearchedText(text, query)}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
