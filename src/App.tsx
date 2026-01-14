import './App.css'
import { TypingEditor } from './components/TypingEditor/TypingEditor'
import data from './assets/data.json'
import { useCallback, useState } from 'react';
import { WordsPerMinute } from './components/WordsPerMinute';
import { Accuracy } from './components/Accuracy';
import { TimeElapsed } from './components/TimeElapsed';
import { Dificulty } from './components/Dificulty';
import { SelectMode } from './components/SelectMode';

type Difficulty = "easy" | "medium" | "hard";

function App() {
   const [currentPassage, setCurrentPassage] = useState<string>(data["easy"][0].text);
   const [isFocus, setIsFocus] = useState<boolean>(false);
   const [correctWords, setCorrectWords] = useState<number>(0);
   const [currentMode, setCurrentMode] = useState<"timed" | "elapsed">("timed");

   const getRandomPassage = (dificulty: Difficulty) => {
      const randomIndex = Math.floor(Math.random() * data[dificulty].length);
      return data[dificulty][randomIndex].text;
   }

   const onTimeElapsedEnd = useCallback(() => {
      // lo que sea cuando termine
   }, []);

   const onSelectDificultyChange = (dificulty: Difficulty) => {
      const passage = getRandomPassage(dificulty);
      setCurrentPassage(passage);
   }

   const onModeChange = (mode: string) => {
      setCurrentMode(mode as "timed" | "elapsed");
   }



   return (
      <section
         className="flex justify-center px-60 h-screen"
         style={{ backgroundColor: "#121212" }}
         >

         <section className="h-full w-full py-40 px-5" style={{ backgroundColor: "#262626" }}>
            <div className="flex justify-between p-4 text-2xl">
               <WordsPerMinute wordsPerMinute={correctWords} />
               <Accuracy current={correctWords} total={currentPassage.length} />
               <TimeElapsed key={currentMode} start={isFocus} onTimeElapsedEnd={onTimeElapsedEnd} mode={currentMode} />
               <Dificulty onSelectDificulty={onSelectDificultyChange} />;
               <SelectMode onSelectMode={onModeChange} />
            </div>
            <div className="h-full relative" onClick={() => setIsFocus(true)}>

               <div className={`h-full ${isFocus ? '' : 'blur-sm' }`}>
                  <TypingEditor passage={currentPassage} isFocus={isFocus} onCorrectWordsChange={(correctWords) => setCorrectWords(correctWords)} />
               </div>
               {isFocus ? null : (
                  <div className="absolute bottom-0 right-0 top-0 left-0 flex justify-center items-center flex-col">
                     <button className=" bg-gray-800 text-white px-4 py-2 rounded mt-4 cursor-pointer" onClick={() => setIsFocus(true)}>Start typing test</button>
                     <p className="text-white">Or click the text to start typing</p>
                  </div>
               )}
            </div>
         </section>
      </section>
   )
}

export default App
