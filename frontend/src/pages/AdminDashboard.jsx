import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const AdminDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({
    title: '', description: '', category: '', thumbnail: '',
  });
  const [editId, setEditId]   = useState(null);
  const [message, setMessage] = useState(null); // { type, text }
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => { fetchCourses(); }, []);

  const fetchCourses = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/courses');
      const data = await response.json();
      setCourses(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  const handleInputChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const url = editId
      ? `http://localhost:5000/api/courses/${editId}`
      : 'http://localhost:5000/api/courses';
    const method = editId ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setMessage({
          type: 'success',
          text: editId ? '✅ Course updated successfully!' : '✅ Course created successfully!',
        });
        setFormData({ title: '', description: '', category: '', thumbnail: '' });
        setEditId(null);
        fetchCourses();
      } else {
        const errorData = await response.json();
        setMessage({ type: 'danger', text: `❌ ${errorData.message}` });
      }
    } catch (error) {
      setMessage({ type: 'danger', text: '❌ Server error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (course) => {
    setEditId(course._id);
    setFormData({
      title:       course.title,
      description: course.description,
      category:    course.category,
      thumbnail:   course.thumbnail || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this course?')) return;
    try {
      const response = await fetch(`http://localhost:5000/api/courses/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${user.token}` },
      });
      if (response.ok) {
        setMessage({ type: 'success', text: '✅ Course deleted successfully!' });
        fetchCourses();
      }
    } catch (error) {
      setMessage({ type: 'danger', text: '❌ Error deleting course.' });
    }
  };

  const cancelEdit = () => {
    setEditId(null);
    setFormData({ title: '', description: '', category: '', thumbnail: '' });
    setMessage(null);
  };

  return (
    <>
      <Navbar />
      <div className="container pb-5 fade-in-up">

        {/* Hero */}
        <div className="dashboard-hero mb-4">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
            <div>
              <h1 className="mb-1">⚙️ Admin Dashboard</h1>
              <p>Manage your courses and platform content.</p>
            </div>
            <div className="d-flex gap-2 flex-wrap">
              <div className="bg-white bg-opacity-25 rounded-3 px-4 py-2 text-center">
                <div className="fw-bold fs-4">{courses.length}</div>
                <small>Total Courses</small>
              </div>
            </div>
          </div>
        </div>

        {/* Alert */}
        {message && (
          <div
            className={`alert alert-${message.type} alert-dismissible d-flex align-items-center`}
            role="alert"
          >
            {message.text}
            <button type="button" className="btn-close ms-auto" onClick={() => setMessage(null)} />
          </div>
        )}

        {/* ── Course Form ──────────────────────────────────────── */}
        <div className="card mb-5">
          <div
            className="card-header d-flex align-items-center gap-2 py-3"
            style={{
              background: editId
                ? 'linear-gradient(90deg,#f59e0b,#d97706)'
                : 'linear-gradient(90deg,#4f46e5,#7c3aed)',
              color: '#fff',
              borderRadius: '12px 12px 0 0',
              fontWeight: 600,
            }}
          >
            <span>{editId ? '✏️ Edit Course' : '➕ Create New Course'}</span>
          </div>
          <div className="card-body p-4">
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="f-title" className="form-label fw-medium" style={{ fontSize: '.85rem' }}>
                    Course Title *
                  </label>
                  <input
                    id="f-title"
                    type="text"
                    className="form-control"
                    name="title"
                    placeholder="e.g. Introduction to React"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="f-category" className="form-label fw-medium" style={{ fontSize: '.85rem' }}>
                    Category *
                  </label>
                  <input
                    id="f-category"
                    type="text"
                    className="form-control"
                    name="category"
                    placeholder="e.g. Web Development"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="col-12">
                  <label htmlFor="f-description" className="form-label fw-medium" style={{ fontSize: '.85rem' }}>
                    Description *
                  </label>
                  <textarea
                    id="f-description"
                    className="form-control"
                    name="description"
                    rows="3"
                    placeholder="Write a short description about this course…"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="col-12">
                  <label htmlFor="f-thumbnail" className="form-label fw-medium" style={{ fontSize: '.85rem' }}>
                    Thumbnail URL <span className="text-muted fw-normal">(optional)</span>
                  </label>
                  <input
                    id="f-thumbnail"
                    type="url"
                    className="form-control"
                    name="thumbnail"
                    placeholder="https://example.com/image.jpg"
                    value={formData.thumbnail}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="d-flex gap-2 mt-4">
                <button
                  type="submit"
                  className="btn btn-primary px-4"
                  disabled={loading}
                  id="course-submit-btn"
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" />
                      Saving…
                    </>
                  ) : (
                    editId ? 'Update Course' : 'Save Course'
                  )}
                </button>
                {editId && (
                  <button
                    type="button"
                    className="btn btn-outline-secondary px-4"
                    onClick={cancelEdit}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* ── Courses Table ─────────────────────────────────────── */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold mb-0" style={{ color: '#1e293b' }}>📋 All Courses</h5>
          <span className="badge rounded-pill" style={{ background: '#4f46e5', fontSize: '.8rem' }}>
            {courses.length} total
          </span>
        </div>

        <div className="card">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead>
                <tr>
                  <th style={{ width: '30%' }}>Title</th>
                  <th style={{ width: '15%' }}>Category</th>
                  <th>Description</th>
                  <th style={{ width: '130px' }} className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.length > 0 ? (
                  courses.map((course) => (
                    <tr key={course._id}>
                      <td className="fw-medium">{course.title}</td>
                      <td>
                        <span className="badge-category">{course.category}</span>
                      </td>
                      <td className="text-muted" style={{ fontSize: '.88rem' }}>
                        {course.description?.substring(0, 70)}
                        {course.description?.length > 70 ? '…' : ''}
                      </td>
                      <td className="text-center">
                        <button
                          className="btn btn-sm btn-outline-warning me-1"
                          style={{ fontSize: '.78rem', borderRadius: '6px' }}
                          onClick={() => handleEdit(course)}
                          title="Edit"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          style={{ fontSize: '.78rem', borderRadius: '6px' }}
                          onClick={() => handleDelete(course._id)}
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center py-5 text-muted">
                      <div style={{ fontSize: '2.5rem' }}>📭</div>
                      <p className="mt-2 mb-0">No courses yet. Create one above!</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </>
  );
};

export default AdminDashboard;