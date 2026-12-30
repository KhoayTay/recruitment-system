import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router";
import { useAuth } from "../context/useAuth.js";

function EditJob() {
    const { jobId } = useParams();
    const navigate = useNavigate();
    const { token } = useAuth();

    const [form, setForm] = useState({
        title: "",
        company: "",
        description: "",
        location: "",
        salary: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const fetchJob = async () => {
            setLoading(true);
            setError("");

            try {
                const response = await fetch(
                    `/api/jobs/${jobId}`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error("Failed to load job");
                }

                const job = await response.json();

                if (!controller.signal.aborted) {
                    setForm({
                        title: job.title ?? "",
                        company: job.company ?? "",
                        description: job.description ?? "",
                        location: job.location ?? "",
                        salary: job.salary ?? ""
                    });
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

        fetchJob();

        return () => controller.abort();

    }, [jobId]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (saving || loading) return;

        setSaving(true);
        setError("");

        try {
            const response = await fetch(
                `/api/jobs/${jobId}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(form)
                }
            );

            const contentType = response.headers.get("content-type");

            const data = contentType?.includes("application/json")
                ? await response.json()
                : {};

            if (!response.ok) {
                throw new Error(
                    data.message ||
                    data.error ||
                    `Update failed (${response.status})`
                );
            }

            navigate("/admin", { replace: true });

        } catch (error) {
            setError(error.message);

        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p>Loading job...</p>;
    }

    return (
        <div className="auth-page">
            <h2>Edit Job</h2>

            {error && (
                <p className="apply-error" role="alert">
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Job Title</label>
                <input
                    id="title"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="company">Company</label>
                <input
                    id="company"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="description">
                    Description
                </label>
                <textarea
                    id="description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows={5}
                    required
                />

                <label htmlFor="location">Location</label>
                <input
                    id="location"
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="salary">Salary</label>
                <input
                    id="salary"
                    name="salary"
                    value={form.salary}
                    onChange={handleChange}
                />

                <button type="submit" disabled={saving}>
                    {saving ? "Saving..." : "Save Changes"}
                </button>
            </form>

            <p>
                <Link to="/admin">
                    Back to Admin Dashboard
                </Link>
            </p>
        </div>
    );
}

export default EditJob;