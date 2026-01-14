import { useEffect, useRef, useState } from "react";

interface TimeElapsedProps {
  start: boolean;
  mode: "timed" | "elapsed";
  onTimeElapsedEnd?: () => void;
}

export const TimeElapsed = ({ start, mode, onTimeElapsedEnd }: TimeElapsedProps) => {
  const totalTime = 60;

  // inicializa según mode (sin setState dentro del effect)
  const [timeElapsed, setTimeElapsed] = useState<number>(() =>
    mode === "timed" ? totalTime : 0
  );

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!start) {
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = null;
      return;
    }

    timerRef.current = setInterval(() => {
      console.log(timeElapsed);
      setTimeElapsed((prev) => {
        if (mode === "timed") {
          const next = prev - 1;
          if (next <= 0) {
            if (timerRef.current) clearInterval(timerRef.current);
            timerRef.current = null;
            onTimeElapsedEnd?.();
            return 0;
          }
          return next;
        } else {
          const next = prev + 1;
          if (!start) {
            if (timerRef.current) clearInterval(timerRef.current);
            timerRef.current = null;
            onTimeElapsedEnd?.();
            return prev;}
          return next;
        }
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = null;
    };
  }, [start, mode, timeElapsed, onTimeElapsedEnd]);

  return <div className="text-white">Time: {timeElapsed}s</div>;
};
