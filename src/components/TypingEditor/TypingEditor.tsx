import { useEffect, useRef, useState } from "react";

interface TypingEditorProps {
   passage: string;
   isFocus?: boolean;
   onCorrectWordsChange?: (correctWords: number) => void;
}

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

export const TypingEditor = ({ passage, isFocus, onCorrectWordsChange }: TypingEditorProps) => {
   const [typedCharStyles, setTypedCharsClassses] = useState<React.CSSProperties[]>([]);
   const [correctWords, setCorrectWords] = useState<number>(0);
   const refInp = useRef<HTMLInputElement>(null);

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
         onCorrectWordsChange?.(correctWords + 1);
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
      if (index === typedCharStyles.length) {
         if (isFocus) {
            return "text-white underline underline-offset-[2px] animate-pulse";
         }
         return "text-white underline underline-offset-[2px]";
      }
      return "text-white opacity-55 ";
   }

   const handleInput = (e: React.KeyboardEvent<HTMLDivElement>) => {
      compareCharacters(e.key);
   }

   useEffect(() => {
      if (isFocus) {
         refInp.current?.focus();
      }
   }, [isFocus]);

   return (
      <div
         className="w-full h-full bg-transparent"
      >
         <input id="inp"
            ref={refInp}
            onKeyDown={handleInput}
            className="opacity-0"
         />

         <div className="border-y border-y-gray-400 p-2 h-full text-5xl whitespace-pre-wrap">
            {passage.split("").map((char, index) => (
               <span key={index} className={getLetterStyle(index)} style={typedCharStyles[index]}>{char}</span>
            ))}
         </div>
      </div>
   )
}

