
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/register";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import AdminDashboard from "./pages/Admin/dashboard";
import AdminSettings from "./pages/Admin/settings";
import AdminUserDetails from "./pages/Admin/userDetails";
import AdminLayout from "./pages/Admin/adminLayout";
function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/login" />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard/>}/>
                <Route path='/admin' element={<AdminLayout/>}>
           
           <Route path='admindashboard' element={<AdminDashboard/>}/>
           <Route path='settings' element={<AdminSettings/>}/>
           <Route path='userdetails' element={<AdminUserDetails/>}/>
        </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
