"use client";

import { useEffect, useState } from "react";

export default function Countdown() {
  const [days, setDays] = useState(15);
  const [hours, setHours] = useState(10);
  const [minutes, setMinutes] = useState(24);
  const [seconds, setSeconds] = useState(9);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prevSec) => {
        if (prevSec > 0) return prevSec - 1;

        setMinutes((prevMin) => {
          if (prevMin > 0) return prevMin - 1;

          setHours((prevHr) => {
            if (prevHr > 0) return prevHr - 1;

            setDays((prevDay) => (prevDay > 0 ? prevDay - 1 : 0));
            return 23;
          });
          return 59;
        });
        return 59;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex gap-5">
      <div>
        <span className="countdown font-mono text-4xl">
          <span
            style={{ "--value": days } as React.CSSProperties}
            aria-live="polite"
            aria-label={String(days)}
          >
            {days}
          </span>
        </span>
        days
      </div>
      <div>
        <span className="countdown font-mono text-4xl">
          <span
            style={{ "--value": hours } as React.CSSProperties}
            aria-live="polite"
            aria-label={String(hours)}
          >
            {hours}
          </span>
        </span>
        hours
      </div>
      <div>
        <span className="countdown font-mono text-4xl">
          <span
            style={{ "--value": minutes } as React.CSSProperties}
            aria-live="polite"
            aria-label={String(minutes)}
          >
            {minutes}
          </span>
        </span>
        minutes
      </div>
      <div>
        <span className="countdown font-mono text-4xl">
          <span
            style={{ "--value": seconds } as React.CSSProperties}
            aria-live="polite"
            aria-label={String(seconds)}
          >
            {seconds}
          </span>
        </span>
        sec
      </div>
    </div>
  );
}