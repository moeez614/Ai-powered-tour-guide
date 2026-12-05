import { useState, useRef } from "react";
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
    const resendLock = useRef(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);
    const [registeredEmail, setRegisteredEmail] = useState("");
    const [resending, setResending] = useState(false);
    const [resendMessage, setResendMessage] = useState("");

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
    setResendMessage("");

    if (form.password !== form.confirmPassword) {
        return setError("Passwords do not match");
    }

    setLoading(true);

    try {
        const data = await apiRequest("/auth/register", {
            method: "POST",
            body: JSON.stringify({
                name: form.name.trim(),
                email: form.email.trim().toLowerCase(),
                password: form.password
            })
        });

        setRegisteredEmail(data.email || form.email);
        setSuccess(data.message);

    } catch (error) {
        setError(error.message);

        // Account created but email delivery failed
        if (error.code === "EMAIL_DELIVERY_FAILED") {
            setRegisteredEmail(form.email.trim().toLowerCase());
        }

    } finally {
        setLoading(false);
    }
};

 const handleResendVerification = async () => {
    if (!registeredEmail || resendLock.current) return;

    resendLock.current = true;
    setResending(true);
    setResendMessage("");

    try {
        const data = await apiRequest(
            "/account/resend-verification",
            {
                method: "POST",
                body: JSON.stringify({
                    email: registeredEmail
                })
            }
        );

        setResendMessage(data.message);

    } catch (error) {
        setResendMessage(
            error.message || "Unable to process your request. Please try again."
        );

    } finally {
        resendLock.current = false;
        setResending(false);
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
                        autoComplete="email"
                        placeholder="you@gmail.com"
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Minimum 10 characters"
                        autoComplete="new-password"
                        minLength={10}
                        required
                    />

                    <label>Confirm password</label>

                    <input
                        type="password"
                        name="confirmPassword"
                        value={form.confirmPassword}
                        autoComplete="new-password"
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
                {registeredEmail && (
    <div className="verification-actions">
        <p>
            Check your inbox for the verification link.
            Also check your spam folder.
        </p>

        <button
            type="button"
            className="account-button"
            onClick={handleResendVerification}
            disabled={resending}
        >
            {resending
                ? "Sending..."
                : "Resend verification email"}
        </button>

        {resendMessage && (
            <p className="account-success">
                {resendMessage}
            </p>
        )}
    </div>
)}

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