import { useSelector } from "react-redux"
import { Navigate, Outlet } from "react-router-dom";


function ProtectedAdmin() {
  const isAuthenticated = useSelector(state => state.authAdmin?.isAuthenticated);
  return isAuthenticated ? <Outlet /> : <Navigate to='/admin/login' replace />;
}

export default ProtectedAdmin;