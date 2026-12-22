import { useEffect, useState } from "react";
import { Link } from "react-router";

function AdminDashboard() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController;

        const fetchJobs = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    "/api/jobs",
                    { signal: controller.signal }
                );

                const data = await response.json();

                const results = Array.isArray(data)
                    ? data
                    : data.jobs;

                if (!Array.isArray(results)) {
                    throw new Error("Unexpected jobs response format");
                }

                setJobs(results);

            } catch (error) {
                if (error.name !== "AbortError") {
                    setError(error.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchJobs();

        return () => controller.abort();
    }, []);

    return (
        <div className="admin-dashboard">
            <h2>Admin Dashboard</h2>

            <h3>Manage Jobs</h3>

            {loading && <p>Loading jobs...</p>}

            {error && (
                <p role="alert" className="apply-error">
                    {error}
                </p>
            )}

            {!loading && !error && jobs.length === 0 && (
                <p>No jobs available.</p>
            )}

            {!loading && !error && jobs.map((job) => (
                <div key={job.id} className="admin-job-card">
                    <h3>{job.title}</h3>

                    <p>
                        <strong>Company:</strong> {job.company}
                    </p>

                    <p>
                        <strong>Location:</strong> {job.location}
                    </p>

                    <p>
                        <strong>Salary:</strong> {job.salary}
                    </p>

                    <Link to={`/jobs/${job.id}`}>
                        View Details
                    </Link>
                </div>
            ))}
        </div>
    );

}

export default AdminDashboard;