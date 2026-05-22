import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Navigate
} from "react-router-dom";

import UserPage from "./components/UserPage";
import AdminPage from "./components/AdminPage";
import SuperAdminPage from "./components/SuperAdminPage";

function App() {
  const [users, setUsers] = useState([]);
  const [logs, setLogs] = useState([]);
  const [serverStatus, setServerStatus] = useState("Підключення до сервера...");

  async function loadUsers() {
    try {
      const response = await fetch("/api/users");
      const data = await response.json();

      setUsers(data);
      setServerStatus("Express сервер підключено");
    } catch (error) {
      setServerStatus("Помилка підключення до Express сервера");
    }
  }

  async function loadLogs() {
    try {
      const response = await fetch("/api/logs");
      const data = await response.json();

      setLogs(data);
    } catch (error) {
      console.log(error);
    }
  }

  async function addLog(text) {
    const response = await fetch("/api/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text })
    });

    const data = await response.json();
    setLogs(data);
  }

  async function toggleBlockFromServer(id) {
    const response = await fetch(`/api/users/${id}/block`, {
      method: "PUT"
    });

    const data = await response.json();

    setUsers(data.users);
    setLogs(data.logs);
  }

  async function changeRoleFromServer(id, newRole) {
    const response = await fetch(`/api/users/${id}/role`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ role: newRole })
    });

    const data = await response.json();

    setUsers(data.users);
    setLogs(data.logs);
  }

  useEffect(() => {
    loadUsers();
    loadLogs();
  }, []);

  return (
      <BrowserRouter>
        <div className="container">
          <h1>Практична робота №9</h1>

          <p className="subtitle">
            React Router + Express: сторінки USER / ADMIN / SUPER ADMIN
          </p>

          <div className="server-status">
            {serverStatus}
          </div>

          <nav className="nav">
            <NavLink to="/user">USER</NavLink>
            <NavLink to="/admin">ADMIN</NavLink>
            <NavLink to="/super-admin">SUPER ADMIN</NavLink>
          </nav>

          <Routes>
            <Route path="/" element={<Navigate to="/user" />} />

            <Route
                path="/user"
                element={<UserPage addLog={addLog} />}
            />

            <Route
                path="/admin"
                element={
                  <AdminPage
                      users={users}
                      toggleBlockFromServer={toggleBlockFromServer}
                  />
                }
            />

            <Route
                path="/super-admin"
                element={
                  <SuperAdminPage
                      users={users}
                      logs={logs}
                      changeRoleFromServer={changeRoleFromServer}
                  />
                }
            />

            <Route
                path="*"
                element={
                  <div className="card">
                    <h2>Сторінку не знайдено</h2>
                    <p>Перейдіть на одну з доступних сторінок через меню.</p>
                  </div>
                }
            />
          </Routes>
        </div>
      </BrowserRouter>
  );
}

export default App;