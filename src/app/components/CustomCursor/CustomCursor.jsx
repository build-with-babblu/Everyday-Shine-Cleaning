
"use client";

import { useEffect, useRef } from "react";
import "./CustomCursor.css";

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const trailRef = useRef([]);

  useEffect(() => {
    const moveCursor = (e) => {
      const x = e.clientX;
      const y = e.clientY;

      if (cursorRef.current) {
        cursorRef.current.style.transform =
          `translate3d(${x}px, ${y}px, 0)`;
      }

      trailRef.current.forEach((dot, index) => {
        if (dot) {
          dot.style.transform =
            `translate3d(${x}px, ${y}px, 0)`;
        }
      });
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <>
      <div className="FireflyCursor" ref={cursorRef}>
        <span className="FireflyGlow"></span>
        <span className="FireflyCore"></span>
      </div>

      {[1, 2, 3, 4].map((item, index) => (
        <span
          key={item}
          className={`FireflyTrail Trail${item}`}
          ref={(el) => (trailRef.current[index] = el)}
        />
      ))}
    </>
  );
}
