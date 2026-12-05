import { useState } from "react";
import logo from "../../assets/logo.png";
import netflix_spinner from "../../assets/netflix_spinner.gif";
import { login, signup } from "../../firebase";
import "./Login.css";

const Login = ({ onGuestLogin }) => {
  const [signState, setSignState] = useState("Sign In");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const user_auth = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (signState === "Sign In") {
      await login(email, password);
    } else {
      await signup(name, email, password);
    }
    setLoading(false);
  };

  return loading ? (
    <div className="login-spinner">
      <img src={netflix_spinner} alt="Loading" />
    </div>
  ) : (
    <main className="login">
      <img src={logo} className="login-logo" alt="Nflix" />
      <div className="login-form">
        <h1>{signState}</h1>
        <form onSubmit={user_auth}>
          {signState === "Sign Up" && (
            <div className="form-field">
              <label htmlFor="login-name" className="sr-only">
                Full name
              </label>
              <input
                id="login-name"
                name="name"
                type="text"
                placeholder="Name"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div className="form-field">
            <label htmlFor="login-email" className="sr-only">
              Email address
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              placeholder="Email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="login-password" className="sr-only">
              Password
            </label>
            <input
              id="login-password"
              name="password"
              type="password"
              placeholder="Password"
              autoComplete={
                signState === "Sign In" ? "current-password" : "new-password"
              }
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="submit-btn">
            {signState}
          </button>

          {onGuestLogin && (
            <button
              type="button"
              className="guest-btn"
              onClick={onGuestLogin}
            >
              Continue as Guest
            </button>
          )}

          <div className="form-help">
            <div className="remember">
              <input
                id="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <label htmlFor="remember-me">Remember Me</label>
            </div>
            <p>Need Help?</p>
          </div>
        </form>
        <div className="form-switch">
          {signState === "Sign In" ? (
            <p>
              New to Netflix?
              <button
                type="button"
                className="form-switch-btn"
                onClick={() => setSignState("Sign Up")}
              >
                Sign Up Now
              </button>
            </p>
          ) : (
            <p>
              Already have an account?
              <button
                type="button"
                className="form-switch-btn"
                onClick={() => setSignState("Sign In")}
              >
                Sign In Now
              </button>
            </p>
          )}
        </div>
      </div>
    </main>
  );
};

export default Login;
