
import { Link, Outlet } from "react-router-dom";

function AdminLayout() {
    return (
        <div>
            <h1>Admin Page</h1>

            <nav>
                <Link to="/admin/admindashboard">AdminDashboard</Link>
                <Link to="/admin/settings">AdminSettings</Link>
                <Link to="/admin/userdetails">AdminUserDetails</Link>
            </nav>

            <Outlet />
        </div>
    );
}

export default AdminLayout;
