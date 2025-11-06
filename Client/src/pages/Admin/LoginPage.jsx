import { useSelector } from 'react-redux';
import Login from '../../components/Login';
import { Navigate } from 'react-router-dom';

function LoginPage() {
  const isAuthenticated = useSelector(state => state.authAdmin?.isAuthenticated);

  if(isAuthenticated) {
    return <Navigate to={'/admin'} replace/>
  }

  return (
    <>
        <Login isAdmin={true}/>
    </>
  )
}

export default LoginPage;