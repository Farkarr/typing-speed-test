interface SelectModeProps {

   onSelectMode: (mode: string) => void;
}

export const SelectMode = ({ onSelectMode }: SelectModeProps) => {
  return (
    <div>
      <span className="text-white">Mode: </span>
      <button className="bg-gray-700 text-white px-2 py-1 rounded cursor-pointer" onClick={() => onSelectMode("timed")}>Timed (60s)</button>&nbsp;
      <button className="bg-gray-700 text-white px-2 py-1 rounded cursor-pointer" onClick={() => onSelectMode("passage")}>Passage</button>
    </div>
  )
}