import { useSelector } from "react-redux";
import Login from "../../components/Login";
import { Navigate } from 'react-router-dom';


function LoginPage() {
  const isAuthenticated = useSelector((state) => state.auth?.isAuthenticated);
  
  if(isAuthenticated){
    return <Navigate to='/' replace/>
  }

  return <Login />
}

export default LoginPage;