import { useEffect, useState } from "react";

import MouseFollower from "../components/MouseFollower";
import MouseState from "../components/MouseState";

const Home = () => {
  const [mousePos, setMousePos] = useState({
    mouseX: 0,
    mouseY: 0,
  });
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        mouseX: e.clientX,
        mouseY: e.clientY,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  });

  return (
    <main className="min-h-dvh w-full screen-bg relative">
      <h1 className="text-teal-400 absolute top-1/2 left-1/2 -translate-1/2 text-8xl font-bold">MOUSE FOLLOWER</h1>
      <MouseFollower />
      <div className="flex gap-12 items-center absolute left-20 bottom-20">
        <MouseState val={mousePos.mouseX} title={"mouseX"}/>
        <MouseState val={mousePos.mouseY} title={"mouseY"}/>
      </div>
    </main>
  );
};

export default Home;
