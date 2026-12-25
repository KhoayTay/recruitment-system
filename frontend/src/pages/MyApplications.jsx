import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../context/useAuth.js";
import ApplicationCard from "../components/ApplicationCard";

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
                <ApplicationCard
                    key={application.id}
                    application={application}
                />
            ))}

        </div>
    );
}

export default MyApplications;