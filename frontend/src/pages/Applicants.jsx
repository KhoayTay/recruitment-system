import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { useAuth } from "../context/useAuth.js";

function Applicants() {
    const { jobId } = useParams();
    const { token } = useAuth();

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        const fetchApplicants = async () => {
            setLoading(true);
            setError("");

            try {
                const response = await fetch(
                    `/api/jobs/${jobId}/applications`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        },
                        signal: controller.signal
                    }
                );

                if (!response.ok) {
                    throw new Error(
                        `Failed to fetch applicants (${response.status})`
                    );
                }

                const data = await response.json();

                const results = Array.isArray(data)
                    ? data
                    : data.applications;

                if (!Array.isArray(results)) {
                    throw new Error("Unexpected response format");
                }

                if (!controller.signal.aborted) {
                    setApplications(results);
                }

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

        fetchApplicants();

        return () => controller.abort();

    }, [jobId, token]);

    const handleStatusChange = async (applicationId, status) => {
        if (updatingId !== null) return;

        if (status === "Rejected") {
            const confirmed = window.confirm(
                "Are you sure you want to reject this applicant?"
            );

            if (!confirmed) {
                return;
            }
        }

        setUpdatingId(applicationId);
        setError("");

        try {
            const response = await fetch(
                `/api/applications/${applicationId}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ status })
                }
            );

            if (!response.ok) {
                const data = await response.json();

                throw new Error(
                    data.message ||
                    data.error ||
                    "Failed to update status"
                );
            }

            setApplications((previous) =>
                previous.map((application) =>
                    application.id === applicationId
                        ? { ...application, status }
                        : application
                )
            );

        } catch (error) {
            setError(error.message);

        } finally {
            setUpdatingId(null);
        }
    };

    return (
        <div className="admin-dashboard">
            <h2>Job Applicants</h2>

            <p>
                <Link to="/admin">
                    Back to Admin Dashboard
                </Link>
            </p>

            {loading && <p>Loading applicants...</p>}

            {error && (
                <p className="apply-error" role="alert">
                    {error}
                </p>
            )}

            {!loading && !error && applications.length === 0 && (
                <p>No applications for this job yet.</p>
            )}

            {!loading && applications.map((application) => (
                <div
                    key={application.id}
                    className="admin-job-card"
                >
                    <h3>
                        {application.name ||
                            application.user_name ||
                            `User #${application.user_id}`}
                    </h3>

                    <p>
                        <strong>Email:</strong>{" "}
                        {application.email || "N/A"}
                    </p>

                    <p>
                        <strong>Applied At:</strong>{" "}
                        {application.applied_at
                            ? new Date(
                                application.applied_at
                            ).toLocaleString()
                            : "N/A"}
                    </p>

                    <p>
                        <strong>Status:</strong>{" "}
                        <span className="application-status">
                            {application.status}
                        </span>
                    </p>

                    <div className="applicant-actions">
                        {["Interview", "Offer", "Rejected"].map((status) => (
                            <button
                                key={status}
                                type="button"
                                className={`status-button status-${status.toLowerCase()}`}
                                disabled={
                                    updatingId !== null ||
                                    application.status === status
                                }
                                onClick={() =>
                                    handleStatusChange(application.id, status)
                                }
                            >
                                {updatingId === application.id
                                    ? "Updating..."
                                    : status === "Rejected"
                                        ? "Reject"
                                        : status}
                            </button>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Applicants;