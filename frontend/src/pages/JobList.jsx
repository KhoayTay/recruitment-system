import { useEffect, useState } from "react";
import JobCard from "../components/JobCard";

function JobList() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState();

    useEffect(() => {
        const controller = new AbortController();

        const fetchJobs = async () => {
            try {
                const response = await fetch("/api/jobs", {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch jobs");
                }

                const data = await response.json();

                const jobList = Array.isArray(data) ? data : data.jobs;

                if (!Array.isArray(jobList)) {
                    throw new Error("Invalid jobs response");
                }

                setJobs(jobList);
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
        <div>
            <h2>Available Jobs</h2>

            {loading && <p>Loading jobs...</p>}

            {error && <p role="alert">{error}</p>}

            {!loading && !error && jobs.length === 0 && (
                <p>No jobs available.</p>
            )}

            <div className="job-list">
                {!loading && !error && jobs.map((job) => (
                    <JobCard
                        key={job.id}
                        job={job}
                    />
                ))}
            </div>
        </div>
    );
}

export default JobList;