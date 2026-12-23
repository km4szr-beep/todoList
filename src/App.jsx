import TodoList from "./TodoList.jsx";
import "./App.css";
import { Routes, Route, Link } from "react-router-dom";
import About from "./About.jsx";

// Shows the title, the page links, and whichever page is picked
function App() {
  return (
    <div className="App">
      <h1>⚙ CoreXY Printer build</h1>
      <nav>
        <Link to="/">Build list</Link>
        <Link to="/about">About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<TodoList />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}

export default App;
