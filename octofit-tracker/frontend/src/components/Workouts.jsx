import { useEffect, useState } from 'react';
import { getApiBaseUrl } from '../utils/api.js';

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadWorkouts() {
      try {
        const response = await fetch(`${getApiBaseUrl()}/api/workouts/`);
        const data = await response.json();
        const records = Array.isArray(data) ? data : data.results || [];
        setWorkouts(records);
      } catch (err) {
        setError(err.message);
      }
    }

    loadWorkouts();
  }, []);

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="card-title h4">Workouts</h2>
        {error ? <p className="text-danger">{error}</p> : null}
        <ul className="list-group list-group-flush">
          {workouts.map((workout) => (
            <li key={workout._id || workout.id} className="list-group-item">
              <strong>{workout.name || 'Untitled workout'}</strong>
              <div className="text-muted">{workout.difficulty || 'Unknown difficulty'}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
