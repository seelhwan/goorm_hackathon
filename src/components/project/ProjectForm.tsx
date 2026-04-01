import { useState } from "react";

interface Props {
  onSubmit: (values: {
    name: string;
    period: string;
    description: string;
  }) => void;
}

export default function ProjectForm({ onSubmit }: Props) {
  const [name, setName] = useState("");
  const [period, setPeriod] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="form-box">
      <div className="form-group">
        <label>프로젝트명</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div className="form-group">
        <label>기간</label>
        <input
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          placeholder="2026.03.01 ~ 2026.06.30"
        />
      </div>

      <div className="form-group">
        <label>개요</label>
        <textarea
          rows={5}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <button
        className="primary-btn"
        onClick={() => onSubmit({ name, period, description })}
      >
        생성하기
      </button>
    </div>
  );
}
