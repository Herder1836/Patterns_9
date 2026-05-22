function AdminPage({ users, toggleBlockFromServer }) {
    return (
        <div className="card admin">
            <h2>Сторінка ADMIN</h2>

            <p>
                Адміністратор отримує список користувачів із Express сервера
                та може змінювати їхній статус.
            </p>

            <table>
                <thead>
                <tr>
                    <th>Ім'я</th>
                    <th>Роль</th>
                    <th>Статус</th>
                    <th>Дія</th>
                </tr>
                </thead>

                <tbody>
                {users.map((user) => (
                    <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.role}</td>
                        <td>{user.blocked ? "Заблокований" : "Активний"}</td>
                        <td>
                            <button onClick={() => toggleBlockFromServer(user.id)}>
                                {user.blocked ? "Розблокувати" : "Заблокувати"}
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default AdminPage;