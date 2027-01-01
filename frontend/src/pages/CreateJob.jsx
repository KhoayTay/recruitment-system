import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/useAuth.js";

function CreateJob() {
    const navigate = useNavigate();
    const { token } = useAuth();

    const [title, setTitle] = useState("");
    const [company, setCompany] = useState("");
    const [description, setDescription] = useState("");
    const [location, setLocation] = useState("");
    const [salary, setSalary] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (loading) return;

        // Validate fields before sending the request
        const fields = {
            title,
            company,
            description,
            location,
            salary
        };

        const emptyField = Object.entries(fields).find(
            ([, value]) => !value.trim()
        );

        if (emptyField) {
            setError(`${emptyField[0]} is required`);
            return;
        }

        setLoading(true);
        setError("");

        try {
            const response = await fetch("/api/jobs", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    title,
                    company,
                    description,
                    location,
                    salary
                })
            });

            const contentType = response.headers.get("content-type");

            const data = contentType?.includes("application/json")
                ? await response.json()
                : {};

            if (!response.ok) {
                throw new Error(
                    data.message ||
                    data.error ||
                    `Failed to create job (${response.status})`
                );
            }

            navigate("/admin", { replace: true });

        } catch (error) {
            setError(error.message);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <h2>Create New Job</h2>

            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Job Title</label>
                <input
                    id="title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    maxLength={255}
                />

                <label htmlFor="company">Company</label>
                <input
                    id="company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    required
                    maxLength={255}
                />

                <label htmlFor="description">
                    Description
                </label>
                <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    rows={5}
                />

                <label htmlFor="location">Location</label>
                <input
                    id="location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                    maxLength={255}
                />

                <label htmlFor="salary">Salary</label>
                <input
                    id="salary"
                    type="text"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    required
                    maxLength={100}
                />

                {error && (
                    <p className="apply-error" role="alert">
                        {error}
                    </p>
                )}

                <button type="submit" disabled={loading}>
                    {loading ? "Creating..." : "Create Job"}
                </button>
            </form>
        </div>
    );
}

export default CreateJob;