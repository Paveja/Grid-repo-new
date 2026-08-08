import { useState } from 'react';

const numbers = Array.from({ length: 100 }, (_, index) => index + 1);

const ones = [
  '',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
  'Thirteen',
  'Fourteen',
  'Fifteen',
  'Sixteen',
  'Seventeen',
  'Eighteen',
  'Nineteen',
];

const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function numberToWord(number) {
  if (number < 20) return ones[number];
  if (number < 100) return `${tens[Math.floor(number / 10)]}${number % 10 ? ` ${ones[number % 10]}` : ''}`;
  return 'One Hundred';
}

function App() {
  const [selectedNumber, setSelectedNumber] = useState(null);
  const selectedWord = selectedNumber ? numberToWord(selectedNumber) : 'Select a number';

  return (
    <main className="page-shell">
      <section className="number-board" aria-labelledby="page-title">
        <header className="board-header">
          <p className="eyebrow">A hundred points of focus</p>
          <h1 id="page-title">Number grid</h1>
          <p className="subtitle">Explore every number from one to one hundred.</p>
        </header>

        <div className="selection" aria-live="polite">
          <span className="selection-label">Number in words</span>
          <p className={selectedNumber ? 'selection-value' : 'selection-value is-placeholder'}>
            {selectedWord}
          </p>
        </div>

        <ul className="grid" aria-label="Numbers 1 through 100">
          {numbers.map((number) => (
            <li key={number}>
              <button
                className={`tile${selectedNumber === number ? ' is-selected' : ''}`}
                type="button"
                aria-label={`${number}, ${numberToWord(number)}`}
                aria-pressed={selectedNumber === number}
                onClick={() => setSelectedNumber(number)}
              >
                {number}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default App;
