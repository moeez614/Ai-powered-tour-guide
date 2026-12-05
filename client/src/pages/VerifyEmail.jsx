
import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { apiRequest } from "../services/api";
import "../styles/Account.css";

export default function VerifyEmail() {
    const [params] = useSearchParams();

    const [status, setStatus] = useState("loading");
    const [message, setMessage] = useState("");

    const requestRef = useRef(null);

    const token = params.get("token");

    useEffect(() => {
        if (!token) {
            setStatus("error");
            setMessage("Verification token is missing");
            return;
        }

        // Reuse the same request during React StrictMode
        if (!requestRef.current || requestRef.current.token !== token) {
            requestRef.current = {
                token,
                promise: apiRequest("/account/verify-email", {
                    method: "POST",
                    body: JSON.stringify({ token })
                })
            };
        }

        requestRef.current.promise
            .then((data) => {
                setStatus("success");
                setMessage(data.message);
            })
            .catch((error) => {
                setStatus("error");
                setMessage(error.message);
            });

    }, [token]);

    return (
        <div className="account-page">
            <div className="account-card">
                <h1>Email verification</h1>

                {status === "loading" && (
                    <p>Verifying your email address...</p>
                )}

                {status === "success" && (
                    <>
                        <p className="account-success">{message}</p>

                        <Link to="/login" className="account-link">
                            Continue to login
                        </Link>
                    </>
                )}

                {status === "error" && (
                    <>
                        <p className="account-error">{message}</p>

                        <Link to="/login" className="account-link">
                            Return to login
                        </Link>
                    </>
                )}
            </div>
        </div>
    );
}
