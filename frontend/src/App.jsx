import { Routes, Route } from "react-router";
import NavBar from "./components/NavBar";
import AdminRoute from "./components/AdminRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import JobList from "./pages/JobList";
import JobDetail from "./pages/JobDetail";
import MyApplications from "./pages/MyApplications";
import AdminDashboard from "./pages/AdminDashboard";


function App() {
    return (
        <div className="app-container">
            <h1>Recruitment System</h1>

            <NavBar />

            <Routes>
                <Route
                    path="/"
                    element={<JobList />}
                />

                <Route
                    path="/jobs/:jobId"
                    element={<JobDetail />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/my-applications"
                    element={<MyApplications />}
                />

                <Route
                    path="/admin"
                    element={
                        <AdminRoute>
                            <AdminDashboard />
                        </AdminRoute>
                    }
                />
            </Routes>
        </div>
    );
}



export default App
