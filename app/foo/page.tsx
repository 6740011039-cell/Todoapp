"use client";
import { useEffect, useState } from "react";

interface FooProps {
  x: number;
}

const Foo = ({x} : FooProps) => {
  useEffect(() => {
    console.log(x)
    return () => console.log("Bye");//unmounting
  }, [x]);
  return <div>Foo</div>
};

const IndexPage = () => {
  const [x, setX] = useState(1);
  const [isShow, setIsShow] = useState(false);

  return (
    <div>
  <button
    className="bg-blue-500 text-white rounded-xl p-2 m-2"
    onClick={() => {
      setX(+new Date());
    }}
  >
    Change X
  </button>

  <button
    className="bg-red-500 text-white rounded-xl p-2 m-2"
    onClick={() => {
      setIsShow(!isShow);
    }}
  >
    Toggle
  </button>

  {isShow && <Foo x={x} />}
</div>
  );
};
export default IndexPage;

//mounted
//updated
//unmounting