import { useState } from "react";
import { useParams } from "react-router-dom";
import { useAppData } from "../store/AppDataContext";
import type { Member, UserLevel } from "../types/project";

const levelOptions: UserLevel[] = ["L1", "L2", "L3"];

export default function MemberManagePage() {
  const { projectId } = useParams();
  const { membersByProject, addMember } = useAppData();
  const [name, setName] = useState("");
  const [role, setRole] = useState("열람자");
  const [level, setLevel] = useState<UserLevel>("L1");

  const members: Member[] = projectId ? membersByProject[projectId] ?? [] : [];

  const handleAddMember = () => {
    if (!projectId || !name.trim()) return;
    addMember(projectId, { name: name.trim(), role: role.trim() || "열람자", level });
    setName("");
    setRole("열람자");
    setLevel("L1");
  };

  return (
    <div>
      <div className="page-header">
        <h2>멤버 관리</h2>
        <button className="primary-btn" onClick={handleAddMember}>+ 멤버 추가</button>
      </div>

      <div className="form-inline card">
        <div className="form-group grow">
          <label>이름</label>
          <input value={name} onChange={(event) => setName(event.target.value)} />
        </div>
        <div className="form-group grow">
          <label>역할</label>
          <input value={role} onChange={(event) => setRole(event.target.value)} />
        </div>
        <div className="form-group small-field">
          <label>권한</label>
          <select value={level} onChange={(event) => setLevel(event.target.value as UserLevel)}>
            {levelOptions.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="card table-card">
        <table>
          <thead>
            <tr>
              <th>이름</th>
              <th>역할</th>
              <th>권한</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.id}>
                <td>{member.name}</td>
                <td>{member.role}</td>
                <td>{member.level}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
