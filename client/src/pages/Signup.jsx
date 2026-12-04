import { useState } from "react";
import { Link } from "react-router-dom";

import { apiRequest } from "../services/api";

import "../styles/Account.css";

export default function Signup() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (form.password !== form.confirmPassword) {
            return setError("Passwords do not match");
        }

        setLoading(true);

        try {
            const data = await apiRequest("/auth/register", {
                method: "POST",
                body: JSON.stringify({
                    name: form.name,
                    email: form.email,
                    password: form.password
                })
            });

            setSuccess(data.message);

        } catch (error) {
            setError(error.message);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="account-page">
            <div className="account-card">
                <h1>Create your account</h1>

                <p>
                    Join NOCK and start planning your journeys.
                </p>

                {error && (
                    <p className="account-error">{error}</p>
                )}

                {success && (
                    <p className="account-success">
                        {success}
                    </p>
                )}

                <form onSubmit={handleSubmit}>
                    <label>Full name</label>

                    <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        minLength={2}
                        maxLength={100}
                        required
                    />

                    <label>Email address</label>

                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Minimum 10 characters"
                        minLength={10}
                        required
                    />

                    <label>Confirm password</label>

                    <input
                        type="password"
                        name="confirmPassword"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        required
                    />

                    <button
                        className="account-button"
                        disabled={loading}
                    >
                        {loading
                            ? "Creating account..."
                            : "Create account"}
                    </button>
                </form>

                <p style={{ marginTop: 20 }}>
                    Already registered?{" "}
                    <Link to="/login" className="account-link">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}