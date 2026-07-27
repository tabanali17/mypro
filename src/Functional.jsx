import { useState } from "react";

function Functional() {
  const [count, setCount] = useState(10);

  console.log(count);

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Like</button>
    </div>
  );
}

export default Functional;