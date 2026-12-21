import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { useAuth } from "../context/useAuth";

function JobDetail() {
    const { jobId } = useParams();
    const navigate = useNavigate();
    const { token, isAuthenticated, logout } = useAuth();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [applying, setApplying] = useState(false);
    const [applyMessage, setApplyMessage] = useState("");
    const [applyError, setApplyError] = useState("");
    const [applied, setApplied] = useState(false);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchJob() {
            setLoading(true);
            setError("");
            setJob(null);

            try {
                const response = await fetch(
                    `/api/jobs/${jobId}`,
                    { signal: controller.signal }
                );

                if (response.status === 404) {
                    throw new Error("Job not found");
                }

                if (!response.ok) {
                    throw new Error("Failed to fetch job");
                }

                const data = await response.json();
                setJob(data);
            } catch (error) {
                if (error.name !== "AbortError") {
                    setError(error.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchJob();

        return () => controller.abort();
    }, [jobId]);

    const handleApply = async () => {
        if (!isAuthenticated || !token) {
            navigate("/login");
            return;
        }

        if (applying || applied) {
            return;
        }

        setApplying(true);
        setApplyError("");
        setApplyMessage("");

        try {
            const response = await fetch(
                `/api/jobs/${jobId}/apply`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const contentType = response.headers.get("content-type");

            const data = contentType?.includes("application/json")
                ? await response.json()
                : {};

            if (response.status === 401) {
                logout();
                navigate("/login", { replace: true });
                return;
            }

            if (!response.ok) {
                throw new Error(
                    data.message ||
                    data.error ||
                    `Application failed (${response.status})`
                );
            }

            setApplied(true);
            setApplyMessage("Application submitted successfully!");

        } catch (error) {
            setApplyError(error.message);
        } finally {
            setApplying(false);
        }
    };

    return (
        <div className="job-detail">
            <Link to="/">← Back to Jobs</Link>

            {loading && <p>Loading job details...</p>}

            {error && <p role="alert">{error}</p>}

            {!loading && !error && job && (
                <article>
                    <h2>{job.title}</h2>

                    <p><strong>Company:</strong> {job.company}</p>
                    <p><strong>Location:</strong> {job.location}</p>
                    <p><strong>Salary:</strong> {job.salary}</p>

                    <h3>Job Description</h3>
                    <p>{job.description}</p>

                    <button
                        type="button"
                        className="apply-button"
                        onClick={handleApply}
                        disabled={applying || applied}
                    >
                        {applying
                            ? "Applying..."
                            : applied
                                ? "Applied"
                                : "Apply Now"}
                    </button>

                    {applyMessage && (
                        <p className="apply-success" role="status">
                            {applyMessage}
                        </p>
                    )}

                    {applyError && (
                        <p className="apply-error" role="alert">
                            {applyError}
                        </p>
                    )}
                </article>
            )}
        </div>
    );
}

export default JobDetail;