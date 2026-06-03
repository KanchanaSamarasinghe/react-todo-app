function TodoForm({ task, setTask, addTodo }) {
  return (
    <form className="todo-form" onSubmit={addTodo}>
      <input
        type="text"
        placeholder="Enter a task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default TodoForm;