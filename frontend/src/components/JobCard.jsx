import { Link } from "react-router";

function JobCard({ job }) {
    return (
        <div className="job-card">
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

            <Link
                className="view-details"
                to={`/jobs/${job.id}`}
            >
                View Details
            </Link>
        </div>
    );
}

export default JobCard;