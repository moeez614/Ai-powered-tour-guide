import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import "../styles/Account.css";

export default function CompleteProfile() {
    const { user, completeProfile } = useAuth();

    const navigate = useNavigate();

    const [form, setForm] = useState({
        country: "",
        city: "",
        age: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            await completeProfile({
                country: form.country,
                city: form.city,
                age: Number(form.age)
            });

            navigate("/", { replace: true });

        } catch (error) {
            setError(error.message);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="account-page">
            <div className="account-card">
                <h1>Complete your profile</h1>

                <p>
                    Welcome {user?.name}.
                    Tell us a little more about yourself.
                </p>

                {error && (
                    <p className="account-error">{error}</p>
                )}

                <form onSubmit={handleSubmit}>
                    <label>Country</label>

                    <input
                        value={form.country}
                        onChange={e => setForm({
                            ...form,
                            country: e.target.value
                        })}
                        placeholder="e.g. Pakistan"
                        required
                    />

                    <label>City</label>

                    <input
                        value={form.city}
                        onChange={e => setForm({
                            ...form,
                            city: e.target.value
                        })}
                        placeholder="e.g. Lahore"
                        required
                    />

                    <label>Age</label>

                    <input
                        type="number"
                        min="13"
                        max="120"
                        value={form.age}
                        onChange={e => setForm({
                            ...form,
                            age: e.target.value
                        })}
                        placeholder="Your age"
                        required
                    />

                    <button
                        className="account-button"
                        disabled={loading}
                    >
                        {loading
                            ? "Saving..."
                            : "Complete profile"}
                    </button>
                </form>
            </div>
        </div>
    );
}