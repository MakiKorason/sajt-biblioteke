
import React from 'react';
import './Snowfall.css';

const Snowfall = () => {
  const snowflakes = Array.from({ length: 32 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: `${Math.random() * 13 + 9}px`,
    duration: `${Math.random() * 12 + 10}s`,
    delay: `${Math.random() * -20}s`,
    opacity: Math.random() * 0.45 + 0.35,
    drift: `${Math.random() * 70 - 35}px`,
    rotation: `${Math.random() * 360}deg`,
  }));

  return (
    <div className="snowfall" aria-hidden="true">
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            fontSize: flake.size,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            opacity: flake.opacity,
            '--drift': flake.drift,
            '--rotation': flake.rotation,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
};

export default Snowfall;
