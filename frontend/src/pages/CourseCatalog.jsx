import { useState, useEffect } from 'react';
import { API_URL } from '../config';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const CourseCatalog = () => {
  const [courses, setCourses]             = useState([]);
  const [searchQuery, setSearchQuery]     = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [message, setMessage]             = useState(null);
  const [enrollingId, setEnrollingId]     = useState(null);

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => { fetchCourses(); }, []);

  const fetchCourses = async () => {
    try {
      const response = await fetch(`${API_URL}/api/courses`);
      const data = await response.json();
      setCourses(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  const handleEnroll = async (courseId) => {
    setEnrollingId(courseId);
    setMessage(null);
    try {
      const response = await fetch(`${API_URL}/api/enrollments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({ courseId }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: '🎉 Successfully enrolled! Check your dashboard.' });
      } else {
        setMessage({ type: 'danger', text: data.message || 'Enrollment failed.' });
      }
    } catch (error) {
      setMessage({ type: 'danger', text: 'Server error during enrollment.' });
    } finally {
      setEnrollingId(null);
    }
  };

  // Search & filter
  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter ? course.category === categoryFilter : true;
    return matchesSearch && matchesCategory;
  });

  const categories = [...new Set(courses.map(c => c.category))];

  // Placeholder colors for cards without thumbnails
  const gradients = [
    'linear-gradient(135deg,#667eea,#764ba2)',
    'linear-gradient(135deg,#f093fb,#f5576c)',
    'linear-gradient(135deg,#4facfe,#00f2fe)',
    'linear-gradient(135deg,#43e97b,#38f9d7)',
    'linear-gradient(135deg,#fa709a,#fee140)',
    'linear-gradient(135deg,#a18cd1,#fbc2eb)',
  ];

  return (
    <>
      <Navbar />
      <div className="container pb-5 fade-in-up">
        {/* Hero */}
        <div className="dashboard-hero mb-4">
          <h1 className="mb-1">📚 Course Catalog</h1>
          <p>Explore our growing library of courses and start learning today.</p>
        </div>

        {/* Alert */}
        {message && (
          <div
            className={`alert alert-${message.type} alert-dismissible d-flex align-items-center gap-2`}
            role="alert"
          >
            {message.text}
            <button
              type="button"
              className="btn-close ms-auto"
              onClick={() => setMessage(null)}
            />
          </div>
        )}

        {/* Search & Filter Row */}
        <div className="card p-3 mb-4" style={{ borderRadius: '12px' }}>
          <div className="row g-3 align-items-center">
            <div className="col-md-7">
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0" style={{ borderRadius: '8px 0 0 8px' }}>
                  🔍
                </span>
                <input
                  type="text"
                  className="form-control border-start-0"
                  placeholder="Search courses by title…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ borderRadius: '0 8px 8px 0' }}
                  id="course-search-input"
                />
              </div>
            </div>
            <div className="col-md-3">
              <select
                className="form-select"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                id="category-filter-select"
              >
                <option value="">All Categories</option>
                {categories.map((cat, idx) => (
                  <option key={idx} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div className="col-md-2">
              <span className="text-muted" style={{ fontSize: '.85rem' }}>
                {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
        </div>

        {/* Course Grid */}
        {filteredCourses.length > 0 ? (
          <div className="row g-4">
            {filteredCourses.map((course, idx) => (
              <div className="col-md-6 col-lg-4" key={course._id}>
                <div className="card h-100">
                  {/* Thumbnail / Gradient Placeholder */}
                  {course.thumbnail ? (
                    <img
                      src={course.thumbnail}
                      className="course-card-img"
                      alt={course.title}
                    />
                  ) : (
                    <div
                      className="course-card-img d-flex align-items-center justify-content-center"
                      style={{
                        background: gradients[idx % gradients.length],
                        fontSize: '3rem',
                      }}
                    >
                      📖
                    </div>
                  )}

                  <div className="card-body d-flex flex-column p-4">
                    <span className="badge-category align-self-start mb-2">
                      {course.category}
                    </span>
                    <h5
                      className="card-title mb-2"
                      style={{ fontSize: '1rem', fontWeight: 600, color: '#1e293b' }}
                    >
                      {course.title}
                    </h5>
                    <p
                      className="card-text text-muted mb-0"
                      style={{ fontSize: '.85rem', flexGrow: 1 }}
                    >
                      {course.description}
                    </p>
                    <button
                      className="btn btn-primary w-100 mt-4"
                      style={{ fontSize: '.88rem' }}
                      onClick={() => handleEnroll(course._id)}
                      disabled={enrollingId === course._id}
                      id={`enroll-btn-${course._id}`}
                    >
                      {enrollingId === course._id ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" />
                          Enrolling…
                        </>
                      ) : (
                        'Enroll Now →'
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5 border rounded-3 bg-white">
            <div style={{ fontSize: '3.5rem' }}>🔎</div>
            <h5 className="mt-3 fw-semibold" style={{ color: '#1e293b' }}>No courses found</h5>
            <p className="text-muted">Try adjusting your search or category filter.</p>
            <button
              className="btn btn-outline-primary"
              onClick={() => { setSearchQuery(''); setCategoryFilter(''); }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CourseCatalog;