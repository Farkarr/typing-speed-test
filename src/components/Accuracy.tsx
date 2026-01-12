import { useMemo } from "react";

interface AccuracyProps {
   current: number;
   total: number;
}
export const Accuracy = ({ current, total }: AccuracyProps) => {
   const accuracyPercentage = useMemo(() => {
      if (total === 0) return 0;
      return Math.round((current / total) * 100);
   }, [current, total]);

   return (
      <div>
         <span className="text-white">Accuracy: </span>
         <span className="text-amber-300">{accuracyPercentage}%</span>
      </div>
   )
}