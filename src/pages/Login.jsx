import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { useApp } from "../context/AppContext";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useApp();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError("");
    await new Promise(r => setTimeout(r, 600));
    const result = login(email, password);
    if (result.success) {
      navigate(result.user.role === "admin" ? "/admin" : "/");
    } else { setError(result.error); }
    setLoading(false);
  };

  const fillDemo = (type) => {
    if (type === "admin") { setEmail("admin@shopkart.com"); setPassword("admin123"); }
    else { setEmail("rahul@example.com"); setPassword("user123"); }
  };

  return (
    <div className="page login-page">
      <div className="login-card">
        <div className="login-brand">
          <span className="login-logo">SHOP<span style={{color:"var(--accent)"}}>KART</span></span>
          <p>Sign in to your account</p>
        </div>

        <div className="demo-creds">
          <span>Quick login:</span>
          <button onClick={() => fillDemo("user")} className="cred-btn">👤 User</button>
          <button onClick={() => fillDemo("admin")} className="cred-btn accent">🛡️ Admin</button>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label>Email</label>
            <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
          </div>
          <div className="input-group">
            <label>Password</label>
            <div className="pass-wrap">
              <input className="input" type={showPass ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required />
              <button type="button" onClick={() => setShowPass(!showPass)} className="pass-toggle">{showPass ? <EyeOff size={16} /> : <Eye size={16} />}</button>
            </div>
          </div>
          {error && <div className="error-msg">⚠ {error}</div>}
          <button type="submit" className="btn btn-primary btn-lg btn-full" disabled={loading}>
            {loading ? "Signing in..." : <><LogIn size={18} /> Sign In</>}
          </button>
        </form>
        <p className="login-footer">Don't have an account? <Link to="/">Browse as guest</Link></p>
      </div>
    </div>
  );
}
