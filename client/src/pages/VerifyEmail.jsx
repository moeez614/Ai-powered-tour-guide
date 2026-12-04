import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { apiRequest } from "../services/api";

import "../styles/Account.css";

export default function VerifyEmail() {
    const [params] = useSearchParams();

    const [status, setStatus] = useState("loading");
    const [message, setMessage] = useState("");

    useEffect(() => {
        const token = params.get("token");

        if (!token) {
            setStatus("error");
            setMessage("Verification token is missing");
            return;
        }

        let active = true;

        apiRequest("/account/verify-email", {
            method: "POST",
            body: JSON.stringify({ token })
        })
            .then(data => {
                if (!active) return;

                setStatus("success");
                setMessage(data.message);
            })
            .catch(error => {
                if (!active) return;

                setStatus("error");
                setMessage(error.message);
            });

        return () => {
            active = false;
        };
    }, [params]);

    return (
        <div className="account-page">
            <div className="account-card">
                <h1>Email verification</h1>

                {status === "loading" && (
                    <p>Verifying your email address...</p>
                )}

                {status === "success" && (
                    <>
                        <p className="account-success">
                            {message}
                        </p>

                        <Link
                            to="/login"
                            className="account-link"
                        >
                            Continue to login
                        </Link>
                    </>
                )}

                {status === "error" && (
                    <>
                        <p className="account-error">
                            {message}
                        </p>

                        <Link
                            to="/login"
                            className="account-link"
                        >
                            Return to login
                        </Link>
                    </>
                )}
            </div>
        </div>
    );
}