import { useState, useEffect } from 'react';
import { API_URL } from '../config';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const StudentDashboard = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchMyEnrollments();
  }, []);

  const fetchMyEnrollments = async () => {
    try {
      const response = await fetch(`${API_URL}/api/enrollments`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      const data = await response.json();
      setEnrollments(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching enrollments:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container pb-5 fade-in-up">
        {/* Hero Banner */}
        <div className="dashboard-hero">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
            <div>
              <h1 className="mb-1">My Learning Dashboard</h1>
              <p>Track your progress and pick up where you left off.</p>
            </div>
            <button
              className="btn btn-light fw-semibold"
              onClick={() => navigate('/catalog')}
              style={{ color: '#4f46e5' }}
            >
              🔍 Browse Courses
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="row g-3 mb-4">
          <div className="col-6 col-md-3">
            <div className="stat-card bg-primary-grad">
              <div className="stat-icon">📚</div>
              <div className="stat-number">{enrollments.length}</div>
              <div className="stat-label">Enrolled Courses</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="stat-card bg-success-grad">
              <div className="stat-icon">✅</div>
              <div className="stat-number">
                {enrollments.filter(e => e.progress === 100).length}
              </div>
              <div className="stat-label">Completed</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="stat-card bg-warning-grad">
              <div className="stat-icon">⏳</div>
              <div className="stat-number">
                {enrollments.filter(e => e.progress > 0 && e.progress < 100).length}
              </div>
              <div className="stat-label">In Progress</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="stat-card bg-info-grad">
              <div className="stat-icon">🎯</div>
              <div className="stat-number">
                {enrollments.length > 0
                  ? Math.round(enrollments.reduce((sum, e) => sum + e.progress, 0) / enrollments.length)
                  : 0}%
              </div>
              <div className="stat-label">Avg Progress</div>
            </div>
          </div>
        </div>

        {/* Enrolled Courses */}
        <h5 className="fw-bold mb-3" style={{ color: '#1e293b' }}>📖 My Courses</h5>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status" />
            <p className="mt-3 text-muted">Loading your courses…</p>
          </div>
        ) : enrollments.length > 0 ? (
          <div className="row g-4">
            {enrollments.map((enrollment) => (
              <div className="col-md-6 col-lg-4" key={enrollment._id}>
                <div className="card h-100">
                  <div className="card-body d-flex flex-column p-4">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="card-title mb-0" style={{ fontSize: '1rem', fontWeight: 600 }}>
                        {enrollment.course?.title}
                      </h5>
                      <span className="badge-category ms-2">{enrollment.course?.category}</span>
                    </div>
                    <p className="text-muted mt-2 mb-3" style={{ fontSize: '.85rem', flexGrow: 1 }}>
                      {enrollment.course?.description}
                    </p>

                    {/* Progress */}
                    <div className="mt-auto">
                      <div className="d-flex justify-content-between mb-1">
                        <small className="text-muted fw-medium">Progress</small>
                        <small className="fw-semibold" style={{ color: '#4f46e5' }}>
                          {enrollment.progress}%
                        </small>
                      </div>
                      <div className="progress" style={{ height: '8px' }}>
                        <div
                          className="progress-bar"
                          role="progressbar"
                          style={{ width: `${enrollment.progress}%` }}
                          aria-valuenow={enrollment.progress}
                          aria-valuemin="0"
                          aria-valuemax="100"
                        />
                      </div>
                      <button className="btn btn-primary w-100 mt-3" style={{ fontSize: '.85rem' }}>
                        Continue Learning →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5 border rounded-3 bg-white">
            <div style={{ fontSize: '3.5rem' }}>📭</div>
            <h5 className="mt-3 fw-semibold" style={{ color: '#1e293b' }}>No courses yet</h5>
            <p className="text-muted mb-4">Enroll in a course to start your learning journey!</p>
            <button className="btn btn-primary" onClick={() => navigate('/catalog')}>
              Browse Courses
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default StudentDashboard;