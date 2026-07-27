import React, { useState, useEffect } from "react";

function Counter() {
  const [num, setNum] = useState(0);
  const product = "Eggs";

  useEffect(() => {
    alert(product + " High Demand");
  }, [num, product]);

  return (
    <div>
      <h2>
        Current {product}'s Count: {num}
      </h2>

      <button onClick={() => setNum(num + 1)}>
        Add To Cart ({num})
      </button>

      <br />
      <br />

      <button onClick={() => setNum(num - 1)}>
        Remove From Cart ({num})
      </button>
    </div>
  );
}

export default Counter;
