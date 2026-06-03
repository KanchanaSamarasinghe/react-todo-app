function TodoItem({ todo, editTodo, deleteTodo, toggleComplete }) {
  return (
    <li className="todo-item">
      <span className={todo.completed ? "completed-task" : ""}>
        {todo.text}
      </span>

      <div className="button-area">
        <button className="complete-btn" onClick={() => toggleComplete(todo.id)}>
          {todo.completed ? "Undo" : "Done"}
        </button>

        <button className="edit-btn" onClick={() => editTodo(todo.id)}>
          Edit
        </button>

        <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;