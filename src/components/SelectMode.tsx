import { useState } from "react";

interface SelectModeProps {

   onSelectMode: (mode: string) => void;
}


const activeButtonStyle =
  "bg-gray-700 text-white px-2 py-1 rounded cursor-pointer";
const inactiveButtonStyle =
  "bg-gray-500 text-white px-2 py-1 rounded cursor-pointer";

export const SelectMode = ({ onSelectMode }: SelectModeProps) => {
   const [activeMode, setActiveMode] = useState<string>("timed");
   const onSelectModeChange = (mode: string) => {
      setActiveMode(mode);
      onSelectMode(mode);
   }
  return (
    <div>
      <span className="text-white">Mode: </span>
      <button className={activeMode === "timed" ? activeButtonStyle : inactiveButtonStyle} onClick={() => onSelectModeChange("timed")}>
         Timed (60s)
      </button>&nbsp;
      <button className={activeMode === "elapsed" ? activeButtonStyle : inactiveButtonStyle} onClick={() => onSelectModeChange("elapsed")}>
         Passage
      </button>
    </div>
  )
}