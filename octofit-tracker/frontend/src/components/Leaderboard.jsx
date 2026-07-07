import { useEffect, useState } from 'react';
import { getApiBaseUrl } from '../utils/api.js';

export default function Leaderboard() {
  const [entries, setEntries] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadLeaderboard() {
      try {
        const response = await fetch(`${getApiBaseUrl()}/api/leaderboard/`);
        const data = await response.json();
        const records = Array.isArray(data) ? data : data.results || [];
        setEntries(records);
      } catch (err) {
        setError(err.message);
      }
    }

    loadLeaderboard();
  }, []);

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="card-title h4">Leaderboard</h2>
        {error ? <p className="text-danger">{error}</p> : null}
        <ol className="list-group list-group-numbered">
          {entries.map((entry) => (
            <li key={entry._id || entry.id} className="list-group-item d-flex justify-content-between align-items-start">
              <div>
                <strong>{entry.username || 'Unknown user'}</strong>
              </div>
              <span className="badge bg-primary rounded-pill">{entry.score ?? 0}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
