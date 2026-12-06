import { useMemo } from "react";

export default function Meteors({ number = 20 }) {
  const meteors = useMemo(
    () =>
      Array.from({ length: number }, (_, index) => ({
        id: index,
        left: `${Math.floor(Math.random() * 140) - 40}%`,
        delay: `${(Math.random() * 6).toFixed(2)}s`,
        duration: `${Math.floor(Math.random() * 6 + 5)}s`,
      })),
    [number],
  );

  return (
    <div aria-hidden="true" className="meteor-bg">
      {meteors.map((meteor) => (
        <span
          className="meteor"
          key={meteor.id}
          style={{
            left: meteor.left,
            animationDelay: meteor.delay,
            animationDuration: meteor.duration,
          }}
        />
      ))}
    </div>
  );
}