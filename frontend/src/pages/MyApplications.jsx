import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../context/useAuth.js";

function MyApplications() {
    const { token, isAuthenticated } = useAuth();

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!token) {
            return;
        }

        const controller = new AbortController();

        const fetchApplications = async () => {
            setLoading(true);
            setError("");

            try {
                const response = await fetch(
                    "/api/applications/my",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        },
                        signal: controller.signal
                    }
                );

                if (!response.ok) {
                    if (response.status === 401) {
                        throw new Error(
                            "Session expired. Please login again."
                        );
                    }

                    throw new Error(
                        `Failed to fetch applications (${response.status})`
                    );
                }

                const data = await response.json();

                const results = Array.isArray(data)
                    ? data
                    : data.applications;

                if (!Array.isArray(results)) {
                    throw new Error(
                        "Unexpected applications response format"
                    );
                }

                setApplications(results);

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

        fetchApplications();

        return () => controller.abort();

    }, [token]);

    if (!isAuthenticated) {
        return (
            <div className="applications-page">
                <h2>My Applications</h2>

                <p>Please login to view your applications.</p>

                <Link to="/login">Login</Link>
            </div>
        );
    }

    return (
        <div className="applications-page">
            <h2>My Applications</h2>

            {loading && <p>Loading applications...</p>}

            {error && (
                <p role="alert" className="apply-error">
                    {error}
                </p>
            )}

            {!loading && !error && applications.length === 0 && (
                <p>You haven't applied for any jobs yet.</p>
            )}

            {!loading && !error && applications.map((application) => (
                <div
                    key={application.id}
                    className="application-card"
                >
                    <h3>
                        {application.job_title ??
                            application.title ??
                            `Job #${application.job_id}`}
                    </h3>

                    {application.company && (
                        <p>
                            <strong>Company:</strong>{" "}
                            {application.company}
                        </p>
                    )}

                    <p>
                        <strong>Status:</strong>{" "}
                        <span className="application-status">
                            {application.status}
                        </span>
                    </p>

                    <p>
                        <strong>Applied At:</strong>{" "}
                        {application.applied_at
                            ? new Date(
                                application.applied_at
                            ).toLocaleString()
                            : "N/A"}
                    </p>

                    <Link to={`/jobs/${application.job_id}`}>
                        View Job Details
                    </Link>
                </div>
            ))}
        </div>
    );
}

export default MyApplications;