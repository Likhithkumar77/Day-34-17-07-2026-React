import React, { useState } from "react";
import Child from "../childtoparent/Child";

function Parent() {
  const [message, setMessage] = useState("");

  // Function to receive data from child
  const receiveMessage = (data) => {
    setMessage(data);
  };

  return (
    <div>
      <h2>Parent Component</h2>

      <p>Message from Child: {message}</p>

      <Child sendMessage={receiveMessage} />
    </div>
  );
}

export default Parent;