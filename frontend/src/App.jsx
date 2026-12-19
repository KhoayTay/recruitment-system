import { Routes, Route } from "react-router";

import JobList from "./pages/JobList";
import JobDetail from "./pages/JobDetail";

function App() {
    return (
        <div className="app-container">
            <h1>Recruitment System</h1>

            <Routes>
                <Route
                    path="/"
                    element={<JobList />}
                />

                <Route
                    path="/jobs/:jobId"
                    element={<JobDetail />}
                />
            </Routes>
        </div>
    );
}



export default App
