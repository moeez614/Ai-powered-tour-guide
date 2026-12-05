import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { apiRequest } from "../services/api";

import "../styles/Account.css";

export default function ResetPassword() {
    const [params] = useSearchParams();

    const token = params.get("token");

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [completed, setCompleted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setMessage("");

        if (!token) {
            return setError("Reset token is missing");
        }

        if (password !== confirmPassword) {
            return setError("Passwords do not match");
        }

        setLoading(true);

        try {
            const data = await apiRequest(
                "/account/reset-password",
                {
                    method: "POST",
                    body: JSON.stringify({
                        token,
                        password
                    })
                }
            );

            setMessage(data.message);
            setCompleted(true);

        } catch (error) {
            setError(error.message);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="account-page">
            <div className="account-card">
                <h1>Reset password</h1>

                <p>
                    Create a new password for your NOCK account.
                </p>

                {error && (
                    <p className="account-error">{error}</p>
                )}

                {message && (
                    <p className="account-success">{message}</p>
                )}

                {!completed && (
                    <form onSubmit={handleSubmit}>
                        <label>New password</label>

                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            minLength={10}
                            required
                        />

                        <label>Confirm new password</label>

                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={e => setConfirmPassword(e.target.value)}
                            minLength={10}
                            required
                        />

                        <button
                            className="account-button"
                            disabled={loading}
                        >
                            {loading
                                ? "Updating..."
                                : "Update password"}
                        </button>
                    </form>
                )}

                {completed && (
                    <Link to="/login" className="account-link">
                        Sign in with your new password
                    </Link>
                )}
            </div>
        </div>
    );
}