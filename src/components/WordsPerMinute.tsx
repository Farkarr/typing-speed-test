// import { useMemo } from "react";

interface WordsPerMinuteProps {
   // onWPMChange?: (wpm: number) => void;
   wordsPerMinute: number;
}

export const WordsPerMinute = ({ wordsPerMinute }: WordsPerMinuteProps) => {
   //cuantos palabras se han escrito correctamente en un minuto
   // const wpm = useMemo(() => {
   //    return 0;
   // }, []);


   return (
      <div>
         <span className="text-white">WPM: </span>
         <span className="text-white">{wordsPerMinute}</span>
      </div>
   )
}