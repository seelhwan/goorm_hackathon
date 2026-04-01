import { mockMembers } from "../data/mockData";

export default function MemberManagePage() {
  return (
    <div>
      <div className="page-header">
        <h2>멤버 관리</h2>
        <button className="primary-btn">+ 멤버 추가</button>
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
            {mockMembers.map((member) => (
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
