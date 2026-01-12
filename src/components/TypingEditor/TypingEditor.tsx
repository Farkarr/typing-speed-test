import { useState } from "react";
import { SelectMode } from "../SelectMode";
import { Dificulty } from "../Dificulty";
import { WordsPerMinute } from "../WordsPerMinute";
import { Accuracy } from "../Accuracy";
import { TimeElapsed } from "../TimeElapsed";

interface TypingEditorProps {
   passage: string;
}

export const TypingEditor = ({ passage }: TypingEditorProps) => {
   const [typedCharStyles, setTypedCharsClassses] = useState<React.CSSProperties[]>([]);
   const [correctWords, setCorrectWords] = useState<number>(0);
   const [isFocus, setIsFocus] = useState<boolean>(false);
   const ignoredKeys = new Set([
      "Shift",
      "CapsLock",
      "Tab",
      "Alt",
      "Control",
      "Meta",
      "Enter",
      "Backspace",
   ]);

   const compareCharacters = (inputChar: string) => {
      if (ignoredKeys.has(inputChar)) {
         return;
      }

      const isCorrectChar = passage[typedCharStyles.length] === inputChar;
      let styles = {};
      if (isCorrectChar) {
         styles = {
            color: "#4DD67B"
         }
         setCorrectWords(correctWords + 1);
         // styles = "#4DD67B";
         // styles = "text-green-500";
      }
      else {
         styles = {
            color: "#D64D5B",
            textDecoration: "underline",
         }
      }
      setTypedCharsClassses([...typedCharStyles, styles]);
   }

   const getLetterStyle = (index: number): string => {
      // if (index < typedCharStyles.length) {
      //    return typedCharStyles[index];
      // }
      if (index === typedCharStyles.length) {
         if (isFocus){
            return "text-white underline underline-offset-[2px] animate-pulse";
         }
         return "text-white underline underline-offset-[2px]";
      }
      return "text-white opacity-55";
   }

   const handleInput = (e: React.KeyboardEvent<HTMLDivElement>) => {
      compareCharacters(e.key);
   }

   const onTimeElapsedEnd = () => {
      
   }

   return (
      <div
         className="w-full h-full bg-transparent"
         onFocus={() => setIsFocus(true)}>
         <input id="inp"
            onKeyDown={handleInput}
            className="opacity-0"
         />
         <div className="flex justify-between p-4 text-2xl">
            <WordsPerMinute wordsPerMinute={correctWords}/>
            <Accuracy current={correctWords} total={passage.length} />
            <TimeElapsed start={isFocus} onTimeElapsedEnd={onTimeElapsedEnd} />
            <Dificulty onSelectDificulty={(dificulty: string) => console.log(dificulty)} />;
            <SelectMode onSelectMode={(mode: string) => console.log(mode)} />
         </div>
         <div className="border-y border-y-gray-400 p-2 h-full text-5xl">
            {passage.split("").map((char, index) => (
               <span key={index} className={getLetterStyle(index)} style={typedCharStyles[index]}>{char}</span>
               // <span key={index} className={typedCharStyles[index] ? typedCharStyles[index] : "text-white opacity-55"}>{char}</span>
            ))}
         </div>
      </div>
   )
}

