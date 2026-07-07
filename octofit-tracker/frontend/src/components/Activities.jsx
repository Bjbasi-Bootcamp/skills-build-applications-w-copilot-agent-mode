import { useEffect, useState } from 'react';
import { getApiBaseUrl } from '../utils/api.js';

export default function Activities() {
  const [activities, setActivities] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadActivities() {
      try {
        const response = await fetch(`${getApiBaseUrl()}/api/activities/`);
        const data = await response.json();
        const records = Array.isArray(data) ? data : data.results || [];
        setActivities(records);
      } catch (err) {
        setError(err.message);
      }
    }

    loadActivities();
  }, []);

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="card-title h4">Activities</h2>
        {error ? <p className="text-danger">{error}</p> : null}
        <ul className="list-group list-group-flush">
          {activities.map((activity) => (
            <li key={activity._id || activity.id} className="list-group-item">
              <strong>{activity.title || 'Untitled activity'}</strong>
              <div className="text-muted">{activity.type || 'Unknown type'}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
