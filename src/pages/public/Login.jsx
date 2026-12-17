import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { replace, useNavigate } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("")
    const auth = useAuth();
    const navigate = useNavigate()

    async function handleSubmit(e) {
        e.preventDefault();

        const trimmedEmail = (email ?? "").trim();

        if(!trimmedEmail) {
            throw new Error("Email is required")
            return;
        }

        await auth.login(email)

        if(auth.isAuthenticated) {
            console.log(auth.user)
            navigate("/dashboard", {replace: true})
        }


    }


    return (
        <section className="public-page login-wrap">
            <p className="eyebrow">Welcome back</p>
            <h1>Log in to TaskFlow</h1>
            <p className="lead">Pick up where you left off.</p>
            <form 
            className="panel login-card"
            onSubmit={handleSubmit}
            >
                <label htmlFor="login-email">Email address</label>
                <input id="login-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
                <label htmlFor="login-password">Password</label>
                <input id="login-password" type="password" placeholder="Enter your password" autoComplete="current-password" />
                <button className="button-primary" type="submit">Log in</button>
                <p className="login-hint">Your workspace is one step away.</p>
            </form>
        </section>
    );
}

export default Login;