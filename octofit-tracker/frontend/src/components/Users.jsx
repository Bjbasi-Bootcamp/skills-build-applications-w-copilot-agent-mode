import { useEffect, useState } from 'react';
import { getApiBaseUrl } from '../utils/api.js';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadUsers() {
      try {
        const response = await fetch(`${getApiBaseUrl()}/api/users/`);
        const data = await response.json();
        const records = Array.isArray(data) ? data : data.results || [];
        setUsers(records);
      } catch (err) {
        setError(err.message);
      }
    }

    loadUsers();
  }, []);

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="card-title h4">Users</h2>
        {error ? <p className="text-danger">{error}</p> : null}
        <ul className="list-group list-group-flush">
          {users.map((user) => (
            <li key={user._id || user.id} className="list-group-item">
              <strong>{user.username || 'Unknown user'}</strong>
              <div className="text-muted">{user.email || 'No email available'}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
