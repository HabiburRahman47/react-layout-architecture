import { Link } from "react-router-dom";

function Home() {
    return (
        <section className="public-page home-page">
            <p className="eyebrow">Make room for what matters</p>
            <h1>Make your day feel <span>more manageable.</span></h1>
            <p className="lead">TaskFlow brings your tasks into one calm, clear space—so you can focus on doing your best work.</p>
            <div className="home-actions">
                <Link className="button-primary" to="/login">Get started</Link>
                <Link className="button-secondary" to="/about">Learn more</Link>
            </div>
            <div className="feature-grid">
                <article className="feature-card">
                    <span className="feature-icon" aria-hidden="true">✓</span>
                    <h2>Stay organized</h2>
                    <p>Keep your priorities and everyday tasks together.</p>
                </article>
                <article className="feature-card">
                    <span className="feature-icon" aria-hidden="true">↗</span>
                    <h2>Make progress</h2>
                    <p>Break big goals into smaller, manageable steps.</p>
                </article>
                <article className="feature-card">
                    <span className="feature-icon" aria-hidden="true">○</span>
                    <h2>Find your focus</h2>
                    <p>See what needs attention without the extra noise.</p>
                </article>
            </div>
        </section>
    );
}

export default Home;