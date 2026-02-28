'use client';
import { useState } from "react"


const Page = () => {
  const [count, setCount] = useState(0);

  const addNumber = () =>{
    setCount(count+1);
  }

  const addNumber1 = () =>{
    setCount(count-1);
  }

  return (
    <div className="flex flex-col items-center gap-6 p-10">
      <label className="bg-blue-300 border-2 p-3 text-3xl font-bold rounded-2xl text-center w-32">
        {count}
      </label>

      <div className="flex gap-4">
        <button
          onClick={addNumber}
          className="bg-blue-300 border-2 p-3 text-3xl font-bold rounded-2xl w-20"
        >
          +
        </button>

        <button
          onClick={addNumber1}
          className="bg-blue-300 border-2 p-3 text-3xl font-bold rounded-2xl w-20"
        >
          -
          </button>
        </div>
    </div>
  );
};
export default Page;