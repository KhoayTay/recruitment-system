import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

function JobDetail() {
    const { jobId } = useParams();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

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

                    <button type="button" disabled>
                        Apply Now
                    </button>
                </article>
            )}
        </div>
    );
}

export default JobDetail;