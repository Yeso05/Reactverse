import { Minus, Plus, RotateCcw } from "lucide-react";
import { useState } from "react";

function CounterPage() {
  const [count, setCount] = useState(0);

  return (
    <main className="page-container narrow-page">
      <section className="page-intro">
        <span className="eyebrow">Practice useState and onClick</span>
        <h1>Counter</h1>
        <p>Click a button to change the number.</p>
      </section>

      <section className="counter-card">
        <p className="counter-label">Current count</p>
        <p className="counter-value" aria-live="polite">
          {count}
        </p>
        <div className="button-row counter-buttons">
          <button
            className="button button-light"
            type="button"
            onClick={() => setCount(count - 1)}
          >
            <Minus size={17} aria-hidden="true" />
            Decrement
          </button>
          <button
            className="button button-primary"
            type="button"
            onClick={() => setCount(count + 1)}
          >
            <Plus size={17} aria-hidden="true" />
            Increment
          </button>
          <button
            className="button button-outline"
            type="button"
            onClick={() => setCount(0)}
          >
            <RotateCcw size={16} aria-hidden="true" />
            Reset
          </button>
        </div>
        <p className="helper-text">
          The count is stored in state. Each click updates the screen.
        </p>
      </section>
    </main>
  );
}

export default CounterPage;
