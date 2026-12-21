import { useState } from 'react';
import { STATUSES } from '../constants';
import { getErrorMessages } from '../api/applications';

const toDateInput = (value) => (value ? value.slice(0, 10) : '');

const emptyForm = () => ({
  company: '',
  role: '',
  status: 'Applied',
  appliedDate: new Date().toISOString().slice(0, 10),
  deadline: '',
  location: '',
  link: '',
  notes: ''
});

const buildInitial = (data) =>
  data
    ? {
        company: data.company || '',
        role: data.role || '',
        status: data.status || 'Applied',
        appliedDate: toDateInput(data.appliedDate),
        deadline: toDateInput(data.deadline),
        location: data.location || '',
        link: data.link || '',
        notes: data.notes || ''
      }
    : emptyForm();

function ApplicationForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState(buildInitial(initialData));
  const [errors, setErrors] = useState([]);
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);
    setSaving(true);

    const payload = {
      company: form.company,
      role: form.role,
      status: form.status,
      deadline: form.deadline || null,
      location: form.location,
      link: form.link,
      notes: form.notes
    };
    if (form.appliedDate) payload.appliedDate = form.appliedDate;

    try {
      await onSubmit(payload);
      if (!initialData) setForm(emptyForm());
    } catch (err) {
      setErrors(getErrorMessages(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="panel form" onSubmit={handleSubmit} noValidate>
      <h2>{initialData ? 'Edit application' : 'Add application'}</h2>

      {errors.length > 0 && (
        <ul className="error-box" role="alert">
          {errors.map((msg) => (
            <li key={msg}>{msg}</li>
          ))}
        </ul>
      )}

      <label>
        Company
        <input name="company" value={form.company} onChange={handleChange} />
      </label>

      <label>
        Role
        <input name="role" value={form.role} onChange={handleChange} />
      </label>

      <label>
        Status
        <select name="status" value={form.status} onChange={handleChange}>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>

      <div className="row">
        <label>
          Applied on
          <input type="date" name="appliedDate" value={form.appliedDate} onChange={handleChange} />
        </label>
        <label>
          Deadline
          <input type="date" name="deadline" value={form.deadline} onChange={handleChange} />
        </label>
      </div>

      <label>
        Location
        <input name="location" value={form.location} onChange={handleChange} />
      </label>

      <label>
        Posting link
        <input
          type="url"
          name="link"
          placeholder="https://..."
          value={form.link}
          onChange={handleChange}
        />
      </label>

      <label>
        Notes
        <textarea name="notes" rows="3" value={form.notes} onChange={handleChange} />
      </label>

      <div className="actions">
        <button type="submit" className="btn primary" disabled={saving}>
          {saving ? 'Saving...' : initialData ? 'Save changes' : 'Add application'}
        </button>
        {initialData && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default ApplicationForm;