import React from "react";

function Child({ sendMessage }) {

  const handleClick = () => {
    sendMessage("Hello Parent, data received from Child!");
  };

  return (
    <div>
      <h2>Child Component</h2>

      <button onClick={handleClick}>
        Send Data to Parent
      </button>
    </div>
  );
}

export default Child;