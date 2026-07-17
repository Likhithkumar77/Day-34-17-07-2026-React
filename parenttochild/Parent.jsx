import React from "react";
import Child from "./Child";

function Parent() {
  const message = "Hello from Parent Component";

  return (
    <div>
      <h2>Parent Component</h2>

      <Child data={message} />
    </div>
  );
}

export default Parent;