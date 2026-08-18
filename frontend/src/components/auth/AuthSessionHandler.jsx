import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { setUnauthorizedHandler } from '../../config/api.js';

const AuthSessionHandler = ({ children }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    setUnauthorizedHandler(() => {
      logout();
      navigate('/login', {
        replace: true,
        state: { sessionExpired: true },
      });
    });
  }, [logout, navigate]);

  return children;
};

export default AuthSessionHandler;
