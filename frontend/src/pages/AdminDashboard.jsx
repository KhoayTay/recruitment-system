import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../context/useAuth.js";

function AdminDashboard() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const { token } = useAuth();
    const [deletingId, setDeletingId] = useState(null);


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

    const handleDelete = async (jobId, jobTitle) => {
        if (deletingId !== null) return;

        const confirmed = window.confirm(
            `Are you sure you want to delete "${jobTitle}"?`
        );

        if (!confirmed) {
            return;
        }

        setDeletingId(jobId);
        setError("");

        try {
            const response = await fetch(
                `/api/jobs/${jobId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (!response.ok) {
                const contentType = response.headers.get("content-type");

                const data = contentType?.includes("application/json")
                    ? await response.json()
                    : {};

                throw new Error(
                    data.message ||
                    data.error ||
                    `Failed to delete job (${response.status})`
                );
            }

            setJobs((previousJobs) =>
                previousJobs.filter((job) => job.id !== jobId)
            );

        } catch (error) {
            setError(error.message);

        } finally {
            setDeletingId(null);
        }
    };

    return (
        <div className="admin-dashboard">
            <h2>Admin Dashboard</h2>

            <Link
                to="/admin/jobs/new"
                className="view-details"
            >
                + Create New Job
            </Link>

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

                    <div className="admin-actions">
                        <Link to={`/jobs/${job.id}`}>
                            View Details
                        </Link>

                        <Link
                            to={`/admin/jobs/${job.id}/edit`}
                            className="edit-button"
                        >
                            Edit Job
                        </Link>

                        <Link
                            to={`/admin/jobs/${job.id}/applicants`}
                            className="applicants-button"
                        >
                            View Applicants
                        </Link>

                        <button
                            type="button"
                            className="delete-button"
                            disabled={deletingId !== null}
                            onClick={() => handleDelete(job.id, job.title)}
                        >
                            {deletingId === job.id ? "Deleting..." : "Delete"}
                        </button>
                    </div>

                </div>
            ))}
        </div>
    );

}

export default AdminDashboard;