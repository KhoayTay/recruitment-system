import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { useAuth } from "../context/useAuth.js";

function JobDetail() {
    const { jobId } = useParams();
    const navigate = useNavigate();
    const { token, isAuthenticated, logout } = useAuth();

    // Job details
    const [jobRequest, setJobRequest] = useState({
        jobId: null,
        job: null,
        error: "",
        finished: false
    });

    // Application status
    const [applicationCheck, setApplicationCheck] = useState({
        jobId: null,
        token: null,
        status: null,
        error: "",
        finished: false
    });

    // Apply action
    const [applying, setApplying] = useState(false);
    const [applyMessage, setApplyMessage] = useState("");
    const [applyError, setApplyError] = useState("");

    // Check whether the loaded job belongs to the current URL
    const jobIsCurrent = jobRequest.jobId === jobId;

    const loading = !jobIsCurrent || !jobRequest.finished;

    const job = jobIsCurrent ? jobRequest.job : null;
    const error = jobIsCurrent ? jobRequest.error : "";

    // Check whether application data belongs to current job and session
    const checkIsCurrent =
        applicationCheck.jobId === jobId &&
        applicationCheck.token === token;

    const checkingApplication =
        isAuthenticated &&
        (!checkIsCurrent || !applicationCheck.finished);

    const applicationStatus =
        isAuthenticated && checkIsCurrent
            ? applicationCheck.status
            : null;

    const applicationError =
        isAuthenticated && checkIsCurrent
            ? applicationCheck.error
            : "";

    // Fetch job details
    useEffect(() => {
        const controller = new AbortController();

        const fetchJob = async () => {
            try {
                const response = await fetch(
                    `/api/jobs/${jobId}`,
                    { signal: controller.signal }
                );

                if (response.status === 404) {
                    throw new Error("Job not found");
                }

                if (!response.ok) {
                    throw new Error(
                        `Failed to fetch job (${response.status})`
                    );
                }

                const data = await response.json();

                if (!controller.signal.aborted) {
                    setJobRequest({
                        jobId,
                        job: data,
                        error: "",
                        finished: true
                    });
                }

            } catch (error) {
                if (
                    error.name !== "AbortError" &&
                    !controller.signal.aborted
                ) {
                    setJobRequest({
                        jobId,
                        job: null,
                        error: error.message,
                        finished: true
                    });
                }
            }
        };

        fetchJob();

        return () => controller.abort();

    }, [jobId]);

    // Fetch application status
    useEffect(() => {
        if (!isAuthenticated || !token) {
            return;
        }

        const controller = new AbortController();

        const checkApplication = async () => {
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

                if (response.status === 401) {
                    throw new Error(
                        "Session expired. Please login again."
                    );
                }

                if (!response.ok) {
                    throw new Error(
                        `Failed to check application (${response.status})`
                    );
                }

                const data = await response.json();

                const applications = Array.isArray(data)
                    ? data
                    : data.applications;

                if (!Array.isArray(applications)) {
                    throw new Error(
                        "Invalid applications response"
                    );
                }

                const existingApplication = applications.find(
                    (application) =>
                        String(application.job_id) === String(jobId)
                );

                if (!controller.signal.aborted) {
                    setApplicationCheck({
                        jobId,
                        token,
                        status: existingApplication?.status ?? null,
                        error: "",
                        finished: true
                    });
                }

            } catch (error) {
                if (
                    error.name !== "AbortError" &&
                    !controller.signal.aborted
                ) {
                    setApplicationCheck({
                        jobId,
                        token,
                        status: null,
                        error: error.message,
                        finished: true
                    });
                }
            }
        };

        checkApplication();

        return () => controller.abort();

    }, [jobId, token, isAuthenticated]);

    // Apply for job
    const handleApply = async () => {
        if (!isAuthenticated || !token) {
            navigate("/login");
            return;
        }

        if (
            applying ||
            checkingApplication ||
            applicationStatus ||
            applicationError
        ) {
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

            setApplicationCheck({
                jobId,
                token,
                status: "Applied",
                error: "",
                finished: true
            });

            setApplyMessage(
                "Application submitted successfully!"
            );

        } catch (error) {
            setApplyError(error.message);

        } finally {
            setApplying(false);
        }
    };

    // Display application status
    const statusLabels = {
        Applied: "Already Applied",
        Interview: "Interview",
        Offer: "Offer Received",
        Rejected: "Application Rejected"
    };

    return (
        <div className="job-detail">
            <Link to="/">← Back to Jobs</Link>

            {loading && <p>Loading job details...</p>}

            {error && (
                <p role="alert">{error}</p>
            )}

            {!loading && !error && job && (
                <article>
                    <h2>{job.title}</h2>

                    <p>
                        <strong>Company:</strong> {job.company}
                    </p>

                    <p>
                        <strong>Location:</strong> {job.location}
                    </p>

                    <p>
                        <strong>Salary:</strong> {job.salary}
                    </p>

                    <h3>Job Description</h3>
                    <p>{job.description}</p>

                    {checkingApplication ? (
                        <p>Checking application status...</p>
                    ) : applicationError ? (
                        <p className="apply-error" role="alert">
                            {applicationError}
                        </p>
                    ) : applicationStatus ? (
                        <div className="application-result">
                            <strong>Application Status:</strong>{" "}
                            <span className="application-status">
                                {statusLabels[applicationStatus] ??
                                    applicationStatus}
                            </span>
                        </div>
                    ) : (
                        <button
                            type="button"
                            className="apply-button"
                            onClick={handleApply}
                            disabled={applying}
                        >
                            {applying
                                ? "Applying..."
                                : "Apply Now"}
                        </button>
                    )}

                    {applyMessage && (
                        <p
                            className="apply-success"
                            role="status"
                        >
                            {applyMessage}
                        </p>
                    )}

                    {applyError && (
                        <p
                            className="apply-error"
                            role="alert"
                        >
                            {applyError}
                        </p>
                    )}
                </article>
            )}
        </div>
    );
}

export default JobDetail;