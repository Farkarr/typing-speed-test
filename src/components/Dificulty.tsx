import { useState } from "react";

type Difficulty = "easy" | "medium" | "hard";

interface DificultyProps {
  onSelectDificulty: (dificulty: Difficulty) => void;
}

const activeButtonStyle =
  "bg-gray-700 text-white px-2 py-1 rounded cursor-pointer";
const inactiveButtonStyle =
  "bg-gray-500 text-white px-2 py-1 rounded cursor-pointer";

export const Dificulty = ({ onSelectDificulty }: DificultyProps) => {
  const [activeDifficulty, setActiveDifficulty] = useState<Difficulty>("easy");

  const onSelectDificultyChange = (difficulty: Difficulty) => {
    setActiveDifficulty(difficulty);
    onSelectDificulty(difficulty);
  };

  return (
    <div>
      <span className="text-white">Difficulty: </span>

      <button
        className={
          activeDifficulty === "easy"
            ? activeButtonStyle
            : inactiveButtonStyle
        }
        onClick={() => onSelectDificultyChange("easy")}
      >
        Easy
      </button>{" "}

      <button
        className={
          activeDifficulty === "medium"
            ? activeButtonStyle
            : inactiveButtonStyle
        }
        onClick={() => onSelectDificultyChange("medium")}
      >
        Medium
      </button>{" "}

      <button
        className={
          activeDifficulty === "hard"
            ? activeButtonStyle
            : inactiveButtonStyle
        }
        onClick={() => onSelectDificultyChange("hard")}
      >
        Hard
      </button>
    </div>
  );
};
