import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-amber-200 p-4 rounded-md">
      <p className="text-lg font-bold">Count: {count}</p>
      <button
        data-foo="bar"
        className="bg-blue-500 text-white p-2 rounded-md"
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>
    </div>
  );
}
