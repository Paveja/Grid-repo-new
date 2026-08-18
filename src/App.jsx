const numbers = Array.from({ length: 100 }, (_, index) => index + 1);

function App() {
  return (
    <main className="page-shell">
      <section className="number-board" aria-labelledby="page-title">
        <header className="board-header">
          <p className="eyebrow">Number grid</p>
          <h1 id="page-title">Numbers 1–100</h1>
          <p className="subtitle">A clear 10×10 view of every number in the set.</p>
        </header>

        <div className="grid" role="list" aria-label="Numbers 1 through 100">
          {numbers.map((number) => (
            <div className="tile" key={number} role="listitem">
              {number}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
