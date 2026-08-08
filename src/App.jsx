import { useState } from 'react';

const numbers = Array.from({ length: 100 }, (_, index) => index + 1);
const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function numberToWord(number) {
  if (number === 100) return 'One Hundred';
  if (number < 10) return ones[number];
  if (number < 20) return teens[number - 10];

  const ten = tens[Math.floor(number / 10)];
  const one = ones[number % 10];
  return one ? `${ten} ${one}` : ten;
}

function App() {
  const [selectedNumber, setSelectedNumber] = useState(1);

  return (
    <main className="page-shell">
      <section className="number-board" aria-labelledby="page-title">
        <header className="board-header">
          <div>
            <p className="eyebrow">Number explorer</p>
            <h1 id="page-title">One to one hundred</h1>
            <p className="subtitle">Select a number to reveal how it is written.</p>
          </div>
          <div className="range-mark" aria-hidden="true">
            <span>01</span>
            <span className="range-line" />
            <span>100</span>
          </div>
        </header>

        <div className="selection" aria-live="polite">
          <span className="selection-label">You selected</span>
          <strong>{numberToWord(selectedNumber)}</strong>
          <span className="selection-number">{selectedNumber}</span>
        </div>

        <div className="grid" role="list" aria-label="Numbers 1 through 100">
          {numbers.map((number) => {
            const isSelected = number === selectedNumber;

            return (
              <button
                className={`tile${isSelected ? ' is-selected' : ''}`}
                key={number}
                type="button"
                aria-label={`${number}, ${numberToWord(number)}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedNumber(number)}
              >
                {number}
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default App;
