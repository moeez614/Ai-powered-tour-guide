
import { useState } from "react";
import { Eye, EyeOff, ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { apiRequest } from "../services/api";

import { useAuth } from "../context/AuthContext";
function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" width="19" height="19" aria-hidden="true">
      <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z" />
      <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.5H5.8v5.3A20 20 0 0 0 24 44Z" />
      <path fill="#FBBC05" d="M12.6 27.5a12 12 0 0 1 0-7.1v-5.3H5.8a20 20 0 0 0 0 17.7l6.8-5.3Z" />
      <path fill="#EA4335" d="M24 11.9c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 5.9 29.5 4 24 4A20 20 0 0 0 5.8 15.1l6.8 5.3c1.6-4.9 6.1-8.5 11.4-8.5Z" />
    </svg>
  );
}

function Login() {
  const [resending, setResending] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [verificationMessage, setVerificationMessage] = useState("");

  const { login, googleLogin } = useAuth();

  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setVerificationMessage("");
    setSubmitting(true);

    try {
      const loggedInUser = await login(email, password);

      navigate(
        loggedInUser.profileCompleted
          ? "/"
          : "/complete-profile",
        { replace: true }
      );

    } catch (error) {
      setError(error.message);

      if (error.code === "EMAIL_NOT_VERIFIED") {
        setVerificationMessage(
          "Your email is not verified. Please resend the verification email."
        );
      }

    } finally {
      setSubmitting(false);
    }
  }
  async function resendVerification() {
    try {
      const data = await apiRequest(
        "/account/resend-verification",
        {
          method: "POST",
          body: JSON.stringify({ email })
        }
      );

      setVerificationMessage(data.message);

    } catch {
      setVerificationMessage(
        "Unable to process your request."
      );
    }
  }
  async function handleGoogleSuccess(response) {
    setError("");
    setSubmitting(true);

    try {
      if (!response.credential) {
        throw new Error("Google authentication failed");
      }

      const loggedInUser = await googleLogin(
        response.credential
      );

      navigate(
        loggedInUser.profileCompleted
          ? "/"
          : "/complete-profile",
        { replace: true }
      );

    } catch (error) {
      setError(error.message);

    } finally {
      setSubmitting(false);
    }
  }

  async function resendVerification() {
    if (!email.trim() || resending || resendCooldown > 0) {
      return;
    }

    setResending(true);
    setVerificationMessage("");

    try {
      const data = await apiRequest(
        "/account/resend-verification",
        {
          method: "POST",
          body: JSON.stringify({
            email: email.trim().toLowerCase()
          })
        }
      );

      setVerificationMessage(data.message);
      setResendCooldown(60);

      const interval = setInterval(() => {
        setResendCooldown(previous => {
          if (previous <= 1) {
            clearInterval(interval);
            return 0;
          }

          return previous - 1;
        });
      }, 1000);

    } catch {
      setVerificationMessage(
        "Unable to process your request."
      );

    } finally {
      setResending(false);
    }
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        * {
          box-sizing: border-box;
        }

        .nock-login {
          --login-bg: #fbfaf7;
          --login-ink: #252a23;
          --login-muted: #85877e;
          --login-green: #455d49;
          --login-border: #e6e5dd;

          width: 100%;
          height: 100vh;
          height: 100dvh;
          min-height: 560px;
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          overflow: hidden;
          background: var(--login-bg);
          color: var(--login-ink);
          font-family: 'Manrope', sans-serif;
        }

        .nock-login .login-visual {
          position: relative;
          min-width: 0;
          height: 100%;
          overflow: hidden;
          background: #333e35;
        }

        .nock-login .login-visual > img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }

        .nock-login .login-visual::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(17,25,19,.04) 15%,
            rgba(17,25,19,.12) 45%,
            rgba(17,25,19,.72) 100%
          );
        }

        .nock-login .login-visual-content {
          position: absolute;
          z-index: 1;
          left: 8%;
          right: 8%;
          bottom: 8%;
          color: white;
        }

        .nock-login .login-visual-tag {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 17px;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .nock-login .login-visual-tag::before {
          content: "";
          width: 22px;
          height: 1px;
          background: rgba(255,255,255,.8);
        }

        .nock-login .login-visual-content h1 {
          max-width: 500px;
          margin: 0;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(35px, 4vw, 57px);
          font-weight: 500;
          line-height: 1.13;
          letter-spacing: -2.5px;
        }

        .nock-login .login-visual-content p {
          max-width: 360px;
          margin: 13px 0 0;
          color: rgba(255,255,255,.82);
          font-size: 12px;
          line-height: 1.8;
        }

        .nock-login .login-panel {
          min-width: 0;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 24px clamp(28px, 6vw, 80px) 19px;
        }

        .nock-login .login-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-shrink: 0;
        }

        .nock-login .login-logo {
          color: var(--login-ink);
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 29px;
          font-weight: 800;
          letter-spacing: -2.5px;
          text-decoration: none;
        }

        .nock-login .login-logo span {
          color: #829276;
        }

        .nock-login .login-back {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: var(--login-muted);
          font-size: 10px;
          text-decoration: none;
        }

        .nock-login .login-back:hover {
          color: var(--login-green);
        }

        .nock-login .login-form-wrap {
          width: 100%;
          max-width: 385px;
          margin: 12px auto;
        }

        .nock-login .login-eyebrow {
          margin-bottom: 9px;
          color: var(--login-green);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .nock-login .login-heading {
          margin: 0;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(29px, 3vw, 37px);
          font-weight: 600;
          letter-spacing: -1.7px;
          line-height: 1.2;
        }

        .nock-login .login-description {
          margin: 9px 0 22px;
          color: var(--login-muted);
          font-size: 11px;
          line-height: 1.7;
        }

        .nock-login .login-google {
          width: 100%;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          border: 1px solid var(--login-border);
          background: white;
          color: var(--login-ink);
          font-family: inherit;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          transition: background .18s ease;
        }

        .nock-login .login-google:hover {
          background: #f2f2ed;
        }

        .nock-login .login-divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 17px 0;
          color: #a0a197;
          font-size: 9px;
        }

        .nock-login .login-divider::before,
        .nock-login .login-divider::after {
          content: "";
          flex: 1;
          height: 1px;
          background: var(--login-border);
        }

        .nock-login .login-field {
          margin-bottom: 14px;
        }

        .nock-login .login-field label {
          display: block;
          margin-bottom: 7px;
          color: #454940;
          font-size: 10px;
          font-weight: 700;
        }

        .nock-login .login-input-wrap {
          position: relative;
        }

        .nock-login .login-input {
          width: 100%;
          height: 43px;
          padding: 0 13px;
          border: 1px solid var(--login-border);
          border-radius: 0;
          outline: none;
          background: white;
          color: var(--login-ink);
          font-family: inherit;
          font-size: 11px;
        }

        .nock-login .login-input::placeholder {
          color: #a6a79e;
        }

        .nock-login .login-input:focus {
          border-color: var(--login-green);
        }

        .nock-login .login-password-input {
          padding-right: 45px;
        }

        .nock-login .login-password-toggle {
          position: absolute;
          top: 50%;
          right: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
          transform: translateY(-50%);
          border: 0;
          background: transparent;
          color: #898c82;
          cursor: pointer;
        }

        .nock-login .login-options {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin: 2px 0 18px;
        }

        .nock-login .login-remember {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #73766d;
          font-size: 9px;
          cursor: pointer;
        }

        .nock-login .login-remember input {
          width: 13px;
          height: 13px;
          margin: 0;
          accent-color: var(--login-green);
        }

        .nock-login .login-forgot {
          color: var(--login-green);
          font-size: 9px;
          font-weight: 700;
          text-decoration: none;
        }

        .nock-login .login-submit {
          width: 100%;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border: 1px solid var(--login-green);
          background: var(--login-green);
          color: white;
          font-family: inherit;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          transition: background .18s ease;
        }

        .nock-login .login-submit:hover {
          background: #354a39;
        }

        .nock-login .login-signup {
          margin: 17px 0 0;
          color: var(--login-muted);
          text-align: center;
          font-size: 10px;
        }

        .nock-login .login-signup a {
          margin-left: 4px;
          color: var(--login-green);
          font-weight: 800;
          text-decoration: none;
        }

        .nock-login .login-footer {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          flex-shrink: 0;
          padding-top: 12px;
          border-top: 1px solid var(--login-border);
          color: #999b91;
          font-size: 9px;
        }

        .nock-login .login-footer a {
          color: inherit;
          text-decoration: none;
        }

        .nock-login a:focus-visible,
        .nock-login button:focus-visible,
        .nock-login input:focus-visible {
          outline: 2px solid var(--login-green);
          outline-offset: 3px;
        }

        /* Compact laptop screens */
        @media (max-height: 700px) and (min-width: 651px) {
          .nock-login {
            min-height: 500px;
          }

          .nock-login .login-panel {
            padding-top: 15px;
            padding-bottom: 12px;
          }

          .nock-login .login-form-wrap {
            margin: 5px auto;
          }

          .nock-login .login-description {
            margin-bottom: 13px;
          }

          .nock-login .login-divider {
            margin: 12px 0;
          }

          .nock-login .login-field {
            margin-bottom: 10px;
          }

          .nock-login .login-signup {
            margin-top: 11px;
          }

          .nock-login .login-visual-content {
            bottom: 6%;
          }
        }

        /* Mobile */
        @media (max-width: 650px) {
          .nock-login {
            height: 100vh;
            height: 100dvh;
            min-height: 620px;
            grid-template-columns: 1fr;
            grid-template-rows: minmax(155px, 27%) 1fr;
          }

          .nock-login .login-visual {
            min-height: 0;
            height: 100%;
          }

          .nock-login .login-visual-content {
            left: 7%;
            right: 7%;
            bottom: 17px;
          }

          .nock-login .login-visual-tag {
            margin-bottom: 8px;
            font-size: 8px;
          }

          .nock-login .login-visual-content h1 {
            max-width: 400px;
            font-size: clamp(25px, 7vw, 34px);
            letter-spacing: -1.5px;
          }

          .nock-login .login-visual-content p {
            display: none;
          }

          .nock-login .login-panel {
            min-height: 0;
            padding: 13px 7% 12px;
          }

          .nock-login .login-logo {
            font-size: 25px;
          }

          .nock-login .login-form-wrap {
            max-width: 430px;
            margin: 10px auto;
          }

          .nock-login .login-heading {
            font-size: 30px;
          }

          .nock-login .login-description {
            margin: 7px 0 15px;
          }

          .nock-login .login-divider {
            margin: 13px 0;
          }

          .nock-login .login-field {
            margin-bottom: 11px;
          }

          .nock-login .login-options {
            margin-bottom: 13px;
          }

          .nock-login .login-signup {
            margin-top: 13px;
          }

          .nock-login .login-footer {
            padding-top: 9px;
          }
        }

        /* Short mobile screens */
        @media (max-width: 650px) and (max-height: 700px) {
          .nock-login {
            grid-template-rows: 145px 1fr;
          }

          .nock-login .login-panel {
            padding-top: 9px;
            padding-bottom: 8px;
          }

          .nock-login .login-form-wrap {
            margin: 4px auto;
          }

          .nock-login .login-heading {
            font-size: 26px;
          }

          .nock-login .login-description {
            margin: 5px 0 10px;
          }

          .nock-login .login-google {
            height: 39px;
          }
           
          .nock-login .login-divider {
            margin: 9px 0;
          }

          .nock-login .login-input {
            height: 39px;
          }

          .nock-login .login-field {
            margin-bottom: 8px;
          }

          .nock-login .login-submit {
            height: 40px;
          }

          .nock-login .login-signup {
            margin-top: 9px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .nock-login *,
          .nock-login *::before,
          .nock-login *::after {
            transition: none !important;
          }
        }
      `}</style>

      <main className="nock-login">
        <section className="login-visual" aria-label="Travel photograph">
          <img
            src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=90"
            alt="Mountain lake surrounded by alpine mountains"
          />

          <div className="login-visual-content">


            <h1>Somewhere out there, your next story awaits.</h1>

            <p>
              Discover remarkable places, understand their stories
              and make every journey meaningful.
            </p>
          </div>
        </section>

        <section className="login-panel">
          <div className="login-top">
            <Link to="/" className="login-logo" aria-label="NOCK home">
              nock<span>.</span>
            </Link>

            <Link to="/" className="login-back">
              <ArrowLeft size={13} />
              Back to home
            </Link>
          </div>

          <div className="login-form-wrap">

            <h2 className="login-heading">Sign in to NOCK</h2>

            <p className="login-description">
              Pick up where your curiosity left off.
              Your next journey starts here.
            </p>
            <div className="login-google">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => {
                  setError("Google sign-in failed");
                }}
                useOneTap={false}
                theme="outline"
                shape="rectangular"
                size="large"
              />
            </div>
            {error && (
              <p
                role="alert"
                style={{
                  color: "#c0392b",
                  fontSize: "12px",
                  marginBottom: "12px"
                }}
              >
                {error}
              </p>
            )}


            <div className="login-divider">OR CONTINUE WITH EMAIL</div>

            <form onSubmit={handleSubmit}>
              <div className="login-field">
                <label htmlFor="login-email">Email address</label>

                <input
                  id="login-email"
                  className="login-input"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="login-field">
                <label htmlFor="login-password">Password</label>

                <div className="login-input-wrap">
                  <input
                    id="login-password"
                    className="login-input login-password-input"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div className="login-options">
                <Link to="/forgot-password" className="login-forgot">
                  Forgot password?
                </Link>
              </div>
              {verificationMessage && (
                <p className="account-success">
                  {verificationMessage}
                </p>
              )}

              {error && (
                <p className="account-error">
                  {error}
                </p>
              )}

              {error && (
                <button
                  type="button"
                  onClick={resendVerification}
                  disabled={
                    resending ||
                    resendCooldown > 0 ||
                    !email.trim()
                  }
                  className="account-button"
                >
                  {resending
                    ? "Sending..."
                    : resendCooldown > 0
                      ? `Resend in ${resendCooldown}s`
                      : "Resend verification email"}
                </button>
              )}
              <button
    type="button"
    onClick={resendVerification}
    disabled={
        !email.trim() ||
        resending ||
        resendCooldown > 0
    }
>
    {resending
        ? "Sending..."
        : resendCooldown > 0
            ? `Resend in ${resendCooldown}s`
            : "Resend verification email"}
</button>

              <button
                type="submit"
                className="login-submit"
                disabled={submitting}
              >
                {submitting ? "Signing in..." : "Sign in"}
                <ArrowUpRight size={14} />
              </button>
            </form>

            <p className="login-signup">
              Don't have an account?
              <Link to="/signup">Create an account</Link>
            </p>
          </div>

          <div className="login-footer">
            <span>© {new Date().getFullYear()} NOCK</span>

            <span>
              <Link to="/privacy">Privacy</Link>
              {" · "}
              <Link to="/terms">Terms</Link>
            </span>
          </div>
        </section>
      </main>
    </>
  );
}

export default Login;
