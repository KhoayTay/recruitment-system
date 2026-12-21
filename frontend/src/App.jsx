import { Routes, Route } from "react-router";
import NavBar from "./components/NavBar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import JobList from "./pages/JobList";
import JobDetail from "./pages/JobDetail";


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
            </Routes>
        </div>
    );
}



export default App
