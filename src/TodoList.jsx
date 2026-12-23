import { useState, useEffect } from "react";
import { buildTasks, phases } from "./buildTasks";

// shows the build tasks and lets you add and delete items from the list
function TodoList() {
  // Loads the saved tasks, or the starter list if nothing is saved
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("duenderTasks");
    return saved ? JSON.parse(saved) : buildTasks;
  });

  // the start of the text box that React can read
  const [newTask, setNewTask] = useState("");
  // holds the phase picked in dropdown
  const [newPhase, setNewPhase] = useState(phases[0]);

  // Saves the tasks every time the list changes
  useEffect(() => {
    localStorage.setItem("duenderTasks", JSON.stringify(tasks));
  }, [tasks]);

  // gives the ability to interactively use the check box
  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }
  // removes one item from the list
  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }
  // this is the function to start to actually add a task to the list
  function addTask(event) {
    event.preventDefault();

    if (newTask.trim() === "") {
      return;
    }

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        phase: newPhase,
        text: newTask.trim(),
        isGate: false,
        done: false,
      },
    ]);
    setNewTask("");
  }

  return (
    <section className="todo-list">
      <h2>3d Printer Build list</h2>
      <p>{tasks.filter((task) => !task.done).length} tasks left to do.</p>
      {/* this is the actual form for the React readable box */}
      <form onSubmit={addTask}>
        <input
          type="text"
          value={newTask}
          onChange={(event) => setNewTask(event.target.value)}
          placeholder="Add a Task"
          aria-label="New Task"
        />
        <select
          value={newPhase}
          onChange={(event) => setNewPhase(event.target.value)}
          aria-label="Phase"
        >
          {phases.map((phase) => (
            <option key={phase} value={phase}>
              {phase}
            </option>
          ))}
        </select>
        <button type="submit">Add</button>
      </form>
      {/* this line was initially for testing, but i liked it so it stayed */}
      <p>You typed: {newTask}</p>
      {phases.map((phase) => (
        <section key={phase} className="phase">
          <h3>{phase}</h3>
          <ul>
            {tasks
              .filter((task) => task.phase === phase)
              .map((task) => (
                <li key={task.id} className={task.isGate ? "gate" : ""}>
                  <label className={task.done ? "done" : ""}>
                    <input
                      type="checkbox"
                      checked={task.done}
                      onChange={() => toggleTask(task.id)}
                    />
                    {task.text}
                  </label>
                  <button type="button" onClick={() => deleteTask(task.id)}>
                    Delete
                  </button>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </section>
  );
}

export default TodoList;
