import { useState } from "react";

function OnChange({ label, initialValue = "" }) {
  const [value, setValue] = useState(initialValue);

  function handleChange(event) {
    setValue(event.target.value);
  }

  return (
    <div>
      <label htmlFor="change-input">{label}</label>
      <input
        id="change-input"
        type="text"
        value={value}
        onChange={handleChange}
      />
      <p>Current value: {value}</p>
    </div>
  );
}

export default OnChange;
