import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const { user: currentUser } = useAuth();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users');
      setUsers(response.data);
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      alert('Ошибка загрузки пользователей');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Удалить пользователя?')) return;
    try {
      await api.delete(`/users/${id}`);
      setUsers(users.filter(u => u.id !== id));
    } catch {
      alert('Ошибка удаления');
    }
  };

  const startEdit = (user) => {
    setEditingId(user.id);
    setEditForm({ first_name: user.first_name, last_name: user.last_name, role: user.role });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const saveEdit = async (id) => {
    try {
      const response = await api.put(`/users/${id}`, editForm);
      setUsers(users.map(u => u.id === id ? response.data : u));
      setEditingId(null);
    } catch {
      alert('Ошибка обновления');
    }
  };

  if (loading) return <div>Загрузка...</div>;

  return (
    <div>
      <h2>Управление пользователями</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Email</th>
            <th>Имя</th>
            <th>Фамилия</th>
            <th>Роль</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              {editingId === user.id ? (
                <>
                  <td>{user.email}</td>
                  <td><input value={editForm.first_name} onChange={e => setEditForm({...editForm, first_name: e.target.value})} /></td>
                  <td><input value={editForm.last_name} onChange={e => setEditForm({...editForm, last_name: e.target.value})} /></td>
                  <td>
                    <select value={editForm.role} onChange={e => setEditForm({...editForm, role: e.target.value})}>
                      <option value="user">user</option>
                      <option value="seller">seller</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td>
                    <button onClick={() => saveEdit(user.id)}>Сохранить</button>
                    <button onClick={cancelEdit}>Отмена</button>
                  </td>
                </>
              ) : (
                <>
                  <td>{user.email}</td>
                  <td>{user.first_name}</td>
                  <td>{user.last_name}</td>
                  <td>{user.role}</td>
                  <td>
                    {user.id !== currentUser?.id && (
                      <button onClick={() => handleDelete(user.id)}>Удалить</button>
                    )}
                    <button onClick={() => startEdit(user)}>Редактировать</button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}