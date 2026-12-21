const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    : '-';

function ApplicationCard({ application, onEdit, onDelete }) {
  const { company, role, status, appliedDate, deadline, location, link, notes } = application;
  const badgeClass = `badge badge-${status.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <article className="card">
      <div className="card-header">
        <div>
          <h3>{company}</h3>
          <p className="role">{role}</p>
        </div>
        <span className={badgeClass}>{status}</span>
      </div>

      <dl className="meta">
        <div>
          <dt>Applied</dt>
          <dd>{formatDate(appliedDate)}</dd>
        </div>
        <div>
          <dt>Deadline</dt>
          <dd>{formatDate(deadline)}</dd>
        </div>
        {location && (
          <div>
            <dt>Location</dt>
            <dd>{location}</dd>
          </div>
        )}
      </dl>

      {notes && <p className="notes">{notes}</p>}

      <div className="card-actions">
        {link && (
          <a href={link} target="_blank" rel="noreferrer">
            Open posting
          </a>
        )}
        <button className="btn" onClick={() => onEdit(application)}>
          Edit
        </button>
        <button className="btn danger" onClick={() => onDelete(application)}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default ApplicationCard;