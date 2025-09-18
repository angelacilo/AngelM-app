import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import axios from 'axios';

function getCsrfToken() {
  const meta = document.querySelector('meta[name="csrf-token"]');
  return meta ? meta.getAttribute('content') : '';
}

function SubmitForm() {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    age: ''
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setErrors({});

    try {
      const csrf = getCsrfToken();
      const response = await axios.post('/api/profiles', {
        first_name: formData.first_name,
        last_name: formData.last_name,
        age: formData.age ? parseInt(formData.age, 10) : ''
      }, {
        headers: {
          'X-CSRF-TOKEN': csrf,
          'Accept': 'application/json'
        }
      });

      setMessage(response?.data?.message || 'Profile submitted successfully!');
      setFormData({ first_name: '', last_name: '', age: '' });
    } catch (error) {
      if (error.response && error.response.status === 422) {
        setErrors(error.response.data.errors || {});
        setMessage(error.response.data.message || 'Validation failed');
      } else if (error.response) {
        setMessage(error.response.data.message || 'An error occurred');
      } else {
        setMessage('Network error. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Submit Profile</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="first_name">First Name</label>
          <input
            id="first_name"
            name="first_name"
            type="text"
            value={formData.first_name}
            onChange={handleChange}
            required
          />
          {errors.first_name && (
            <div className="error">{Array.isArray(errors.first_name) ? errors.first_name.join(' ') : String(errors.first_name)}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="last_name">Last Name</label>
          <input
            id="last_name"
            name="last_name"
            type="text"
            value={formData.last_name}
            onChange={handleChange}
            required
          />
          {errors.last_name && (
            <div className="error">{Array.isArray(errors.last_name) ? errors.last_name.join(' ') : String(errors.last_name)}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="age">Age</label>
          <input
            id="age"
            name="age"
            type="number"
            min="1"
            value={formData.age}
            onChange={handleChange}
            required
          />
          {errors.age && (
            <div className="error">{Array.isArray(errors.age) ? errors.age.join(' ') : String(errors.age)}</div>
          )}
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit'}
        </button>
      </form>

      {message && <div className="message">{message}</div>}

      <style>{`
        .container { max-width: 480px; margin: 2rem auto; padding: 1rem; }
        form { display: flex; flex-direction: column; gap: 1rem; }
        .form-group { display: flex; flex-direction: column; }
        label { font-weight: 600; margin-bottom: 0.25rem; }
        input { padding: 0.5rem; font-size: 1rem; }
        button { padding: 0.6rem 1rem; font-size: 1rem; cursor: pointer; }
        .error { color: #b00020; margin-top: 0.25rem; font-size: 0.9rem; }
        .message { margin-top: 1rem; padding: 0.75rem; background: #f0fdf4; border: 1px solid #bbf7d0; }
      `}</style>
    </div>
  );
}

const rootEl = document.getElementById('app');
if (rootEl) {
  ReactDOM.render(<SubmitForm />, rootEl);
}
