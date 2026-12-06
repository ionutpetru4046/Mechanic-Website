import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LogOut,
  BookOpen,
  CheckCircle,
  Clock,
  Wrench,
  CalendarDays,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '../../context/authContext';
import API from '../../api/api';
import styles from './AdminDashboard.module.css';

const AdminDashboard = () => {
  const { logout, user } = useAuth();
  const [stats, setStats] = useState({
    totalBookings: 0,
    todayBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await API.get('/bookings/admin/bookings', {
          headers: { Authorization: `Bearer ${token}` },
        });

        const bookings = response.data.bookings || [];
        const today = new Date().toDateString();

        const todayBookings = bookings.filter(
          (b) => new Date(b.date).toDateString() === today,
        );
        const pendingBookings = bookings.filter(
          (b) => b.status?.toLowerCase() === 'pending',
        );

        const completedBookings = bookings.filter(
          (b) => b.status?.toLowerCase() === 'completed',
        );

        setStats({
          totalBookings: bookings.length,
          todayBookings: todayBookings.length,
          pendingBookings: pendingBookings.length,
          completedBookings: completedBookings.length,
        });

        setRecentBookings(bookings.slice(0, 8));
      } catch (error) {
        console.error('Failed to fetch admin data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  const handleLogout = () => {
    logout();
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return 'status-completed';
      case 'confirmed':
        return 'status-confirmed';
      case 'pending':
        return 'status-pending';
      case 'cancelled':
      case 'canceled':
        return 'status-cancelled';
      default:
        return 'status-pending';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (timeString) => {
    if (!timeString) return 'N/A';
    return timeString.substring(0, 5);
  };

  if (loading) {
    return (
      <div className={styles.adminDashboard}>
        <div className={styles.loadingState}>
          <div className={styles.loadingSpinner} />
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.adminDashboard}>
      {/* Dashboard Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            EXPERT AUTOMOTIVE · ADMINISTRATION
          </div>

          <h1 className={styles.headerTitle}>Workshop Overview</h1>

          <p className={styles.headerSubtitle}>
            Welcome back, {user?.name || 'Admin'}. Here&apos;s what&apos;s
            happening at your workshop.
          </p>
          <div className={styles.headerMeta}>
            <span className={styles.dateLabel}>
              <CalendarDays size={15} />
              {new Date().toLocaleDateString('en-IE', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </span>

            <span className={styles.pendingNotice}>
              <span className={styles.pendingDot} />
              {stats.pendingBookings} bookings awaiting confirmation
            </span>
          </div>
        </div>

        <div className={styles.headerActions}>
          <Link to="/admin/bookings" className={styles.headerLink}>
            <CalendarDays size={17} />
            View Bookings
            <ArrowRight size={16} />
          </Link>

          <button
            onClick={handleLogout}
            className={styles.logoutButton}
            type="button"
          >
            <LogOut size={17} />
            Sign Out
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      {/* Statistics */}
      <section className={styles.statsGrid} aria-label="Booking statistics">
        <article className={styles.statCard}>
          <div className={styles.statTop}>
            <span className={styles.statLabel}>Total Bookings</span>
            <span className={styles.statIcon}>
              <BookOpen size={20} />
            </span>
          </div>
          <h2 className={styles.statNumber}>{stats.totalBookings}</h2>
          <p className={styles.statDescription}>All workshop bookings</p>
        </article>

        <article className={`${styles.statCard} ${styles.pending}`}>
          <div className={styles.statTop}>
            <span className={styles.statLabel}>Today&apos;s Jobs</span>
            <span className={styles.statIcon}>
              <CalendarDays size={20} />
            </span>
          </div>
          <h2 className={styles.statNumber}>{stats.todayBookings}</h2>
          <p className={styles.statDescription}>Scheduled for today</p>
        </article>

        <article className={`${styles.statCard} ${styles.warning}`}>
          <div className={styles.statTop}>
            <span className={styles.statLabel}>Pending</span>
            <span className={styles.statIcon}>
              <Clock size={20} />
            </span>
          </div>
          <h2 className={styles.statNumber}>{stats.pendingBookings}</h2>
          <p className={styles.statDescription}>Awaiting confirmation</p>
        </article>

        <article className={`${styles.statCard} ${styles.success}`}>
          <div className={styles.statTop}>
            <span className={styles.statLabel}>Completed</span>
            <span className={styles.statIcon}>
              <CheckCircle size={20} />
            </span>
          </div>
          <h2 className={styles.statNumber}>{stats.completedBookings}</h2>
          <p className={styles.statDescription}>Successfully completed</p>
        </article>
      </section>

      {/* Main Content */}
      <section className={styles.contentGrid}>
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.sectionEyebrow}>WORKSHOP ACTIVITY</span>
              <h2 className={styles.sectionTitle}>Recent Bookings</h2>
            </div>

            <Link to="/admin/bookings" className={styles.viewAllLink}>
              View All
              <ArrowRight size={16} />
            </Link>
          </div>

          {recentBookings.length > 0 ? (
            <div className={styles.tableWrapper}>
              <div className={styles.tableHeader}>
                <div>Customer</div>
                <div>Service</div>
                <div>Date</div>
                <div>Time</div>
                <div>Status</div>
              </div>

              {recentBookings.map((booking) => {
                const bookingStatus = booking.status || 'Pending';
                const normalizedStatus = bookingStatus.toLowerCase();

                return (
                  <div key={booking._id} className={styles.tableRow}>
                    <div className={styles.tableCell}>
                      <span className={styles.customerName}>
                        {booking.user?.name || booking.user?.email || 'N/A'}
                      </span>
                    </div>

                    <div className={styles.tableCell}>
                      <span className={styles.service}>
                        {booking.service || 'General'}
                      </span>
                    </div>

                    <div className={styles.tableCell}>
                      {formatDate(booking.date)}
                    </div>

                    <div className={styles.tableCell}>
                      {formatTime(booking.time)}
                    </div>

                    <div className={styles.tableCell}>
                      <span
                        className={`${styles.statusBadge} ${styles[getStatusColor(normalizedStatus)]}`}
                      >
                        {bookingStatus}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <BookOpen size={30} />
              <h3>No bookings yet</h3>
              <p>New customer bookings will appear here.</p>
            </div>
          )}
        </div>

        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.sectionEyebrow}>MANAGEMENT</span>
              <h2 className={styles.sectionTitle}>Quick Actions</h2>
            </div>
          </div>

          <div className={styles.quickActionsGrid}>
            <Link to="/admin/bookings" className={styles.actionButton}>
              <span className={styles.actionIcon}>
                <CalendarDays size={21} />
              </span>
              <span>
                <strong>All Bookings</strong>
                <small>Manage workshop appointments</small>
              </span>
              <ArrowRight size={17} />
            </Link>

            <Link to="/book-now" className={styles.actionButton}>
              <span className={styles.actionIcon}>
                <Wrench size={21} />
              </span>
              <span>
                <strong>New Booking</strong>
                <small>Create a new appointment</small>
              </span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom Action Buttons */}
    </div>
  );
};

export default AdminDashboard;
