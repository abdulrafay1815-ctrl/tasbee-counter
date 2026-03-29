import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      
      <h1 className="text-9xl font-bold mb-10">
        {count}
      </h1>

      <div className="flex gap-4">
        <button
          onClick={() => setCount(count + 1)}
          className="bg-green-500 text-white px-6 py-3 rounded-xl text-xl"
        >
          Count
        </button>

        <button
          onClick={() => setCount(0)}
          className="bg-red-500 text-white px-6 py-3 rounded-xl text-xl"
        >
          Reset
        </button>
      </div>

    </div>
  );
}