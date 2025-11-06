import { Route, Routes } from "react-router-dom";
import Protected from './components/Protected';
import Home from './pages/User/Home';
import UserDetails from './pages/User/UserDetails';
import LoginPage from "./pages/User/LoginPage";


function UserRoutes() {
    return (
        <>
            <Routes>

                <Route element={<Protected />}>
                    <Route path="/" element={<Home />} />
                </Route>
                <Route element={<Protected />}>
                    <Route path="/view" element={<UserDetails />} />
                </Route>
                <Route path="/login" element={<LoginPage />} />
            </Routes>
        </>
    )
}

export default UserRoutes;