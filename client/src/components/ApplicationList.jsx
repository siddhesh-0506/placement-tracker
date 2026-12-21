import ApplicationCard from './ApplicationCard';

function ApplicationList({ applications, onEdit, onDelete }) {
  if (applications.length === 0) {
    return <p className="empty">No applications found. Add one to get started.</p>;
  }

  return (
    <div className="list">
      {applications.map((app) => (
        <ApplicationCard key={app._id} application={app} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default ApplicationList;