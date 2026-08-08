const numbers = Array.from({ length: 100 }, (_, index) => index + 1);

function App() {
  return (
    <main className="page-shell">
      <section className="number-board" aria-labelledby="page-title">
        <header className="board-header">
          <p className="eyebrow">A hundred points of focus</p>
          <h1 id="page-title">Number grid</h1>
          <p className="subtitle">Explore every number from one to one hundred.</p>
        </header>

        <div className="grid" role="list" aria-label="Numbers 1 through 100">
          {numbers.map((number) => (
            <div className="tile" key={number} role="listitem">
              <span>{number}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
