import React from "react";
import { showMessage, addNumbers } from "../callingfunctionjsx/functions";

function Button() {

  const handleClick = () => {
    showMessage();

    const result = addNumbers(10, 20);
    console.log(result);
  };

  return (
    <button onClick={handleClick}>
      Click Me
    </button>
  );
}

export default Button;