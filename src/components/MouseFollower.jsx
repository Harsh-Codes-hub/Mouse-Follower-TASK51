import { useEffect, useRef } from "react";

const MouseFollower = () => {
  const pointerRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const pointer = pointerRef.current;
    const follower = followerRef.current;

    const handleMouseMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;

      requestAnimationFrame(() => {
        pointer.style.transform = `translate(${x - 25}px, ${y - 25}px)`;
        follower.style.transform = `translate(${x - 45}px, ${y - 45}px)`;
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <>
      <div
        ref={pointerRef}
        className="fixed top-0 left-0 w-15 aspect-square bg-white pointer-events-none z-50 rounded-full moveLateAni mix-blend-difference"
        style={{ transform: "translate(0px, 0px)" }}
      />

      <div
        ref={followerRef}
        className="fixed top-0 left-0 w-25 aspect-square border-2 border-white pointer-events-none z-40 rounded-full moveAni mix-blend-difference"
        style={{ transform: "translate(0px, 0px)" }}
      />
    </>
  );
};

export default MouseFollower;
