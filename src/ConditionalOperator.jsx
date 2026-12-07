import { useState } from "react";

function ConditionalOperator() {
  const [showAlice, setShowAlice] = useState(true);

  return (
    <section>
      <h2>Conditional Operator</h2>
      <p>Name: {showAlice ? "Alice" : "Bob"}</p>
      <button
        className="button button-outline button-small"
        type="button"
        onClick={() => setShowAlice((current) => !current)}
      >
        {showAlice ? "Show Bob" : "Show Alice"}
      </button>
    </section>
  );
}

export default ConditionalOperator;
