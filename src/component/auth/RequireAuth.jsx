import { Navigate } from 'react-router-dom';


const RequireAuth = ({ children }) => {
  const token = localStorage.getItem("auth_token");

  // If not logged in, send the user to the login page.
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};


export default RequireAuth
