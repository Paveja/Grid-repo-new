import { useMemo, useState } from 'react';

const starterTodos = [
  { id: 1, title: 'Review project brief', completed: true },
  { id: 2, title: 'Map out the first sprint', completed: false },
  { id: 3, title: 'Send a progress update', completed: false },
  { id: 4, title: 'Block time for deep work', completed: false },
];

const filters = [
  { key: 'all', label: 'All tasks' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
];

function App() {
  const [todos, setTodos] = useState(starterTodos);
  const [newTodo, setNewTodo] = useState('');
  const [filter, setFilter] = useState('all');

  const visibleTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((todo) => !todo.completed);
    if (filter === 'completed') return todos.filter((todo) => todo.completed);
    return todos;
  }, [filter, todos]);

  const remainingCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.length - remainingCount;

  function addTodo(event) {
    event.preventDefault();
    const title = newTodo.trim();
    if (!title) return;

    setTodos((currentTodos) => [
      ...currentTodos,
      { id: Date.now(), title, completed: false },
    ]);
    setNewTodo('');
  }

  function toggleTodo(id) {
    setTodos((currentTodos) => currentTodos.map((todo) => (
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )));
  }

  function deleteTodo(id) {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  }

  function clearCompleted() {
    setTodos((currentTodos) => currentTodos.filter((todo) => !todo.completed));
  }

  return (
    <main className="page-shell">
      <div className="app-frame">
        <header className="app-header">
          <div className="brand-mark" aria-hidden="true">✓</div>
          <div>
            <p className="eyebrow">Personal workspace</p>
            <p className="brand-name">Daymark</p>
          </div>
          <div className="date-label">
            <span className="status-dot" aria-hidden="true" />
            <span>Tuesday, June 18</span>
          </div>
        </header>

        <section className="hero" aria-labelledby="page-title">
          <div>
            <p className="eyebrow">Your focus for today</p>
            <h1 id="page-title">Make space for<br /><em>what matters.</em></h1>
          </div>
          <p className="hero-note">Small steps add up.<br />Keep moving forward.</p>
        </section>

        <section className="todo-panel" aria-label="Todo list">
          <form className="add-form" onSubmit={addTodo}>
            <label className="sr-only" htmlFor="new-todo">Add a new task</label>
            <input
              id="new-todo"
              type="text"
              value={newTodo}
              onChange={(event) => setNewTodo(event.target.value)}
              placeholder="What needs to be done?"
              autoComplete="off"
            />
            <button className="add-button" type="submit">Add task <span aria-hidden="true">＋</span></button>
          </form>

          <div className="list-toolbar">
            <div className="filter-tabs" role="tablist" aria-label="Filter tasks">
              {filters.map((item) => (
                <button
                  className={filter === item.key ? 'filter-tab active' : 'filter-tab'}
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === item.key}
                  onClick={() => setFilter(item.key)}
                >
                  {item.label}
                  {item.key === 'all' && <span className="count">{todos.length}</span>}
                </button>
              ))}
            </div>
            {completedCount > 0 && (
              <button className="clear-button" type="button" onClick={clearCompleted}>Clear completed</button>
            )}
          </div>

          <div className="todo-list" role="list">
            {visibleTodos.map((todo) => (
              <article className={todo.completed ? 'todo-item completed' : 'todo-item'} key={todo.id} role="listitem">
                <button
                  className="check-button"
                  type="button"
                  aria-label={todo.completed ? `Mark ${todo.title} as active` : `Complete ${todo.title}`}
                  aria-pressed={todo.completed}
                  onClick={() => toggleTodo(todo.id)}
                >
                  {todo.completed && <span aria-hidden="true">✓</span>}
                </button>
                <span className="todo-title">{todo.title}</span>
                <button className="delete-button" type="button" aria-label={`Delete ${todo.title}`} onClick={() => deleteTodo(todo.id)}>×</button>
              </article>
            ))}
            {visibleTodos.length === 0 && (
              <div className="empty-state">
                <span className="empty-icon" aria-hidden="true">✦</span>
                <p>{filter === 'completed' ? 'No completed tasks yet.' : 'You’re all caught up.'}</p>
                <span>Enjoy the clear space.</span>
              </div>
            )}
          </div>

          <footer className="list-footer">
            <span>{remainingCount} {remainingCount === 1 ? 'task' : 'tasks'} remaining</span>
            <span className="progress-label">{todos.length ? Math.round((completedCount / todos.length) * 100) : 0}% complete</span>
          </footer>
        </section>
      </div>
    </main>
  );
}

export default App;
