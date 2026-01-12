type Difficulty = "easy" | "medium" | "hard";

interface DificultyProps {
   onSelectDificulty: (dificulty: Difficulty) => void;
}  

export const Dificulty = ({ onSelectDificulty }: DificultyProps) => {
  return (
    <div>
      <span className="text-white">Dificulty: </span>
      <button className="bg-gray-700 text-white px-2 py-1 rounded cursor-pointer" onClick={() => onSelectDificulty("easy")}>Easy</button>&nbsp;
      <button className="bg-gray-700 text-white px-2 py-1 rounded cursor-pointer" onClick={() => onSelectDificulty("medium")}>Medium</button>&nbsp;
      <button className="bg-gray-700 text-white px-2 py-1 rounded cursor-pointer" onClick={() => onSelectDificulty("hard")}>Hard</button>
    </div>
  )
}