function TodoItem({ todo, fetchTodos }) {

  const toggleStatus = async () => {
    await fetch(`http://localhost:5000/todos/${todo.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status: !todo.status,
      }),
    });

    fetchTodos();
  };

  return (
    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
      <input
        type="checkbox"
        checked={todo.status}
        onChange={toggleStatus}
      />

      <h2
        style={{
          textDecoration: todo.status ? "line-through" : "none",
          margin: 0,
        }}
      >
        {todo.task}
      </h2>
    </div>
  );
}

export default TodoItem;
