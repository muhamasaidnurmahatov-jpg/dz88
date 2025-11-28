import { useState } from "react";

function Form({ fetchTodos }) {
  const [task, setTask] = useState("");

  const addTask = async () => {
    if (!task.trim()) return;

    await fetch("http://localhost:5000/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        task: task,
        status: false
      }),
    });

    setTask("");      
    fetchTodos();     
  };

  return (
    <div>
      <input
        type="text"
        value={task}
        placeholder="Enter task..."
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask} disabled={!task.trim()}>
        Add task
      </button>
    </div>
  );
}

export default Form;
