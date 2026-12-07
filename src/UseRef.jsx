import { useRef } from "react";

function UseRef() {
  const inputRef = useRef(null);

  function focusInput() {
    inputRef.current?.focus();
  }

  return (
    <section>
      <h2>useRef Example</h2>
      <input ref={inputRef} type="text" placeholder="Type something" />
      <button
        className="button button-primary button-small"
        type="button"
        onClick={focusInput}
      >
        Focus input
      </button>
    </section>
  );
}

export default UseRef;
