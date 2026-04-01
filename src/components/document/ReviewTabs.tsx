import type { UserLevel } from "../../types/project";

interface Props {
  level: UserLevel;
  onChange: (level: UserLevel) => void;
}

export default function ReviewTabs({ level, onChange }: Props) {
  const levels: UserLevel[] = ["L1", "L2", "L3"];

  return (
    <div className="tabs">
      {levels.map((item) => (
        <button
          key={item}
          className={`tab ${level === item ? "active" : ""}`}
          onClick={() => onChange(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
