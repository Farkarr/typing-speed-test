import './App.css'
import { TypingEditor } from './components/TypingEditor/TypingEditor'
import data from './assets/data.json'
import { useState } from 'react';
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
   
   const getRandomPassage = (dificulty: Difficulty) => {
      const randomIndex = Math.floor(Math.random() * data[dificulty].length);
      return data[dificulty][randomIndex].text;
   }

   const onTimeElapsedEnd = () => {
      
   }

   const onSelectDificultyChange = (dificulty: Difficulty) => {
      const passage = getRandomPassage(dificulty);
      setCurrentPassage(passage);
      setIsFocus(true);
   }



   return (
      <section 
         className="flex justify-center px-60 h-screen" 
         style={{ backgroundColor: "#121212" }} 
         onFocus={() => setIsFocus(true)}>

         <section className="h-full w-full py-40 px-5" style={{ backgroundColor: "#262626" }}>
            <div className="flex justify-between p-4 text-2xl">
               <WordsPerMinute wordsPerMinute={correctWords} />
               <Accuracy current={correctWords} total={currentPassage.length} />
               <TimeElapsed start={isFocus} onTimeElapsedEnd={onTimeElapsedEnd} />
               <Dificulty onSelectDificulty={onSelectDificultyChange} />;
               <SelectMode onSelectMode={(mode: string) => console.log(mode)} />
            </div>
            <TypingEditor passage={currentPassage} isFocus={isFocus} onCorrectWordsChange={(correctWords) => setCorrectWords(correctWords)} />
         </section>
      </section>
   )
}

export default App
