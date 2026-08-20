import { useEffect, useMemo, useState } from 'react';

const initialTasks = [
  { id: 1, title: 'Review project brief', due: 'Today', priority: 'high', completed: false },
  { id: 2, title: 'Schedule kickoff with the team', due: 'Tomorrow', priority: 'medium', completed: false },
  { id: 3, title: 'Organize design references', due: 'Friday', priority: 'low', completed: true },
];

const filters = ['All tasks', 'Today', 'Upcoming', 'Completed'];

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('revolte-tasks')) || initialTasks;
    } catch {
      return initialTasks;
    }
  });
  const [newTask, setNewTask] = useState('');
  const [activeFilter, setActiveFilter] = useState('All tasks');

  useEffect(() => {
    localStorage.setItem('revolte-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const visibleTasks = useMemo(() => tasks.filter((task) => {
    if (activeFilter === 'Completed') return task.completed;
    if (activeFilter === 'Today') return task.due === 'Today' && !task.completed;
    if (activeFilter === 'Upcoming') return task.due !== 'Today' && !task.completed;
    return true;
  }), [activeFilter, tasks]);

  const remainingCount = tasks.filter((task) => !task.completed).length;

  function addTask(event) {
    event.preventDefault();
    const title = newTask.trim();
    if (!title) return;
    setTasks((current) => [{ id: crypto.randomUUID(), title, due: 'Today', priority: 'medium', completed: false }, ...current]);
    setNewTask('');
  }

  function toggleTask(id) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, completed: !task.completed } : task));
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  return (
    <main className="app-shell">
      <aside className="sidebar" aria-label="Task navigation">
        <div className="brand"><span className="brand-mark">r</span><span>revolte</span></div>
        <div className="sidebar-label">Workspace</div>
        <nav className="filter-nav">
          {filters.map((filter) => (
            <button className={`nav-item${activeFilter === filter ? ' active' : ''}`} key={filter} type="button" onClick={() => setActiveFilter(filter)}>
              <span className="nav-icon" aria-hidden="true">{filter === 'All tasks' ? '◒' : filter === 'Today' ? '○' : filter === 'Upcoming' ? '⌁' : '✓'}</span>
              {filter}
              {filter === 'All tasks' && <span className="count">{remainingCount}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer"><span className="avatar">JD</span><div><strong>Jordan Davis</strong><small>Personal workspace</small></div><span className="more">•••</span></div>
      </aside>

      <section className="content" aria-labelledby="page-title">
        <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> {activeFilter}</div><button className="help-button" type="button" aria-label="Help">?</button></header>
        <div className="content-inner">
          <div className="page-heading"><div><p className="eyebrow">Tuesday, October 24</p><h1 id="page-title">{activeFilter}</h1><p className="subtitle">A clear mind starts with a clear list.</p></div><div className="progress-card"><span>Daily progress</span><strong>{tasks.length ? Math.round((tasks.filter((task) => task.completed).length / tasks.length) * 100) : 0}%</strong><div className="progress-track"><span style={{ width: `${tasks.length ? (tasks.filter((task) => task.completed).length / tasks.length) * 100 : 0}%` }} /></div></div></div>
          <form className="add-form" onSubmit={addTask}><span className="plus" aria-hidden="true">+</span><input value={newTask} onChange={(event) => setNewTask(event.target.value)} placeholder="What needs to be done?" aria-label="New task" /><button type="submit">Add task <span>↵</span></button></form>
          <div className="list-header"><span>{visibleTasks.length} {visibleTasks.length === 1 ? 'task' : 'tasks'}</span><button type="button" onClick={() => setTasks((current) => current.filter((task) => !task.completed))}>Clear completed</button></div>
          <div className="task-list" aria-live="polite">
            {visibleTasks.length ? visibleTasks.map((task) => <article className={`task-row${task.completed ? ' completed' : ''}`} key={task.id}><button className="check" type="button" aria-label={`${task.completed ? 'Mark incomplete' : 'Complete'} ${task.title}`} aria-pressed={task.completed} onClick={() => toggleTask(task.id)}>{task.completed ? '✓' : ''}</button><div className="task-copy"><h2>{task.title}</h2><span className="task-meta"><span className={`priority ${task.priority}`}>{task.priority} priority</span><span className="dot">•</span>{task.due}</span></div><button className="delete" type="button" aria-label={`Delete ${task.title}`} onClick={() => deleteTask(task.id)}>×</button></article>) : <div className="empty-state"><strong>Nothing here yet</strong><span>Add a task and make some progress.</span></div>}
          </div>
          <p className="keyboard-hint"><kbd>⌘</kbd><kbd>↵</kbd> to add a task <span>•</span> <kbd>?</kbd> for shortcuts</p>
        </div>
      </section>
    </main>
  );
}

export default App;
