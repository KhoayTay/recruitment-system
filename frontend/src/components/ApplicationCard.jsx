import { Link } from "react-router";

function ApplicationCard({ application }) {
    return (
        <div className="application-card">
            <h3>{application.title}</h3>

            <p>
                <strong>Company:</strong>{" "}
                {application.company}
            </p>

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
    );
}

export default ApplicationCard;