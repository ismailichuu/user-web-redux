
import { ToastContainer } from "react-toastify";
import { Provider } from "react-redux";
import store from './redux/store';
import UserRoutes from "./UserRoutes";
import AdminRoutes from "./AdminRoutes";
import { Route, Routes } from "react-router-dom";


function App() {
  return (
    <>
      <ToastContainer theme="dark" />
      <Provider store={store}>
        <Routes>
          <Route path="/*" element={<UserRoutes />} />
          <Route path="/admin/*" element={<AdminRoutes />} />
        </Routes>
      </Provider>
    </>
  )
}

export default App;