import { useAuth } from '../context/AuthContext.jsx';
import { formatDate } from '../utils/formatters.js';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Profile</h1>
          <p className="page-subtitle">Your account information</p>
        </div>
      </div>

      <div className="profile-card card">
        <div className="profile-card__avatar" aria-hidden="true">
          {user?.name?.charAt(0)?.toUpperCase() || '?'}
        </div>
        <dl className="profile-details">
          <div className="profile-details__row">
            <dt>Name</dt>
            <dd>{user?.name}</dd>
          </div>
          <div className="profile-details__row">
            <dt>Email</dt>
            <dd>{user?.email}</dd>
          </div>
          <div className="profile-details__row">
            <dt>Member since</dt>
            <dd>{user?.createdAt ? formatDate(user.createdAt) : '—'}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
};

export default Profile;
