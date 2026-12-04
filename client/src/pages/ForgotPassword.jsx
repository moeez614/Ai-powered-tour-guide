import { useState } from "react";
import { Link } from "react-router-dom";

import { apiRequest } from "../services/api";

import "../styles/Account.css";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");

        try {
            const data = await apiRequest(
                "/account/forgot-password",
                {
                    method: "POST",
                    body: JSON.stringify({ email })
                }
            );

            setMessage(data.message);

        } catch {
            setMessage(
                "Unable to process your request. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="account-page">
            <div className="account-card">
                <h1>Forgot password?</h1>

                <p>
                    Enter your registered email address.
                    We'll send instructions if an account exists.
                </p>

                {message && (
                    <p className="account-success">
                        {message}
                    </p>
                )}

                <form onSubmit={handleSubmit}>
                    <label>Email address</label>

                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                    />

                    <button
                        className="account-button"
                        disabled={loading}
                    >
                        {loading
                            ? "Sending..."
                            : "Send reset link"}
                    </button>
                </form>

                <p style={{ marginTop: 20 }}>
                    <Link to="/login" className="account-link">
                        Back to login
                    </Link>
                </p>
            </div>
        </div>
    );
}