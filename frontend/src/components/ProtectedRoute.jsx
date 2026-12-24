
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {
  const userSession = JSON.parse(
    localStorage.getItem("ayojanaUser") || "null"
  );

  const adminSession = JSON.parse(
    localStorage.getItem("ayojanaAdmin") || "null"
  );

  const currentSession = adminSession || userSession;

  if (!currentSession?.isLoggedIn) {
    return (
      <Navigate
        to={role === "admin" ? "/login?role=admin" : "/login"}
        replace
      />
    );
  }

  if (currentSession.role !== role) {
    return (
      <Navigate
        to={
          currentSession.role === "admin"
            ? "/admin/dashboard"
            : "/user-dashboard"
        }
        replace
      />
    );
  }

  return children;
}

export default ProtectedRoute;
