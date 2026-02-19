import { useState } from "react";
import Card from "../../components/common/Card";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import { useAuth } from "../../auth/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import loginImg from "../../assets/login.jpg";

export default function Login() {
    const { login } = useAuth();
    const nav = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [busy, setBusy] = useState(false);
    const [err, setErr] = useState<string | null>(null);

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErr(null);
        setBusy(true);

        // Basic validation
        if (!email || !password) {
            setErr("Please fill in all fields");
            setBusy(false);
            return;
        }

        try {

            const user = await login(email, password);


            if (user.role === "ADMIN") {
                nav("/admin");
            } else if (user.role === "CONDUCTOR" || user.role === "DRIVER") { // ADDED DRIVER
                nav("/conductor");

            } else {
                nav("/app");
            }
        } catch (ex: any) {

            const message = ex?.response?.data?.message || ex?.message || "Login failed";
            setErr(typeof message === 'string' ? message : "Invalid credentials");
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="authWrap">
            <div className="authLeft">
                <img src={loginImg} className="authImage" alt="login" />
                <div className="authImageOverlay">
                    <h2>Welcome Back!</h2>
                    <p>Login to book your bus tickets and manage your bookings</p>
                </div>
            </div>

            <Card className="authCard">
                <h2 className="authTitle">Login</h2>

                {/* Error Display */}
                {err && (
                    <div className="alert error-message" style={{
                        color: 'white',
                        backgroundColor: '#ff4d4d',
                        padding: '10px',
                        borderRadius: '4px',
                        marginBottom: '1rem',
                        fontSize: '0.9rem',
                        textAlign: 'center'
                    }}>
                        {err}
                    </div>
                )}

                <form onSubmit={onSubmit} className="form">
                    <Input
                        label="Email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <Button disabled={busy} type="submit" className="full">
                        {busy ? "Logging in..." : "Login"}
                    </Button>
                </form>

                <p className="authHint">
                    Don't have an account? <Link to="/register">Register here</Link>
                </p>
            </Card>
        </div>
    );
}