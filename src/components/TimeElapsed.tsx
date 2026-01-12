import { useEffect, useState } from "react";

interface TimeElapsedProps {
   start: boolean;
   onTimeElapsedEnd?: () => void;
}
export const TimeElapsed = ({ start, onTimeElapsedEnd }: TimeElapsedProps) => {
   const totalTime = 60; //seconds
   const [timeElapsed, setTimeElapsed] = useState<number>(0);

   useEffect(() => {
      if (!start) return;

      const timer = setInterval(() => {
         setTimeElapsed((prev) => {
            if (prev >= totalTime) {
               clearInterval(timer);
               onTimeElapsedEnd?.();
               return prev;
            }
            return prev + 1;
         });
      }, 1000);

      // cleanup: se ejecuta cuando cambia start o se desmonta el componente
      return () => clearInterval(timer);
   }, [start, onTimeElapsedEnd]);

   return (
      <div className="text-white">Time: {timeElapsed}s</div>
   )
}