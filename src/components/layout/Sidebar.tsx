import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const menus = [{ label: "프로젝트", path: "/projects" }];

  return (
    <aside className="sidebar">
      <div>
        <h1 className="logo">Secure Groupware</h1>

        <nav className="menu">
          {menus.map((menu) => {
            const active = location.pathname.startsWith(menu.path);
            return (
              <Link
                key={menu.path}
                to={menu.path}
                className={`menu-item ${active ? "active" : ""}`}
              >
                {menu.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="user-box">
        <div>박책임</div>
        <div className="user-level">L3 관리자</div>
      </div>
    </aside>
  );
}
