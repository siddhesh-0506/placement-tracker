import { useCallback, useEffect, useState } from 'react';
import './App.css';
import {
  fetchApplications,
  createApplication,
  updateApplication,
  deleteApplication,
  getErrorMessages
} from './api/applications';
import ApplicationForm from './components/ApplicationForm';
import ApplicationList from './components/ApplicationList';
import Filters from './components/Filters';

function App() {
  const [applications, setApplications] = useState([]);
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);

  // Wait 300 ms after typing stops before calling the API.
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (status) params.status = status;
      if (debouncedSearch) params.search = debouncedSearch;
      setApplications(await fetchApplications(params));
    } catch (err) {
      setError(getErrorMessages(err)[0]);
    } finally {
      setLoading(false);
    }
  }, [status, debouncedSearch]);

  useEffect(() => {
    load();
  }, [load]);

  // Errors are thrown on purpose: the form catches them and shows them.
  const handleSubmit = async (payload) => {
    if (editing) {
      await updateApplication(editing._id, payload);
      setEditing(null);
    } else {
      await createApplication(payload);
    }
    await load();
  };

  const handleDelete = async (application) => {
    const ok = window.confirm(`Delete ${application.role} at ${application.company}?`);
    if (!ok) return;
    try {
      await deleteApplication(application._id);
      if (editing && editing._id === application._id) setEditing(null);
      await load();
    } catch (err) {
      setError(getErrorMessages(err)[0]);
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Placement Application Tracker</h1>
        <p>Keep every application, deadline and status in one place.</p>
      </header>

      <main className="layout">
        <ApplicationForm
          key={editing ? editing._id : 'new'}
          initialData={editing}
          onSubmit={handleSubmit}
          onCancel={() => setEditing(null)}
        />

        <section className="panel">
          <div className="list-header">
            <h2>Applications ({applications.length})</h2>
            <Filters
              status={status}
              search={search}
              onStatusChange={setStatus}
              onSearchChange={setSearch}
            />
          </div>

          {error && (
            <div className="error-box" role="alert">
              {error}{' '}
              <button className="link-btn" onClick={load}>
                Retry
              </button>
            </div>
          )}

          {loading ? (
            <p className="empty">Loading...</p>
          ) : (
            !error && (
              <ApplicationList
                applications={applications}
                onEdit={setEditing}
                onDelete={handleDelete}
              />
            )
          )}
        </section>
      </main>
    </div>
  );
}

export default App;