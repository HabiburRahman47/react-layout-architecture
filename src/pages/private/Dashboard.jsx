function Dashboard() {
    return (
        <section>
            <div className="dashboard-welcome">
                <div>
                    <p className="eyebrow">Your overview</p>
                    <h1>Good morning, Habib</h1>
                    <p>Here’s a quick look at what’s happening today.</p>
                </div>
                <div className="welcome-mark" aria-hidden="true">✦</div>
            </div>

            <div className="stats-grid" aria-label="Task summary">
                <article className="stat-card">
                    <span>Tasks completed</span>
                    <strong>12 <small className="stat-positive">+3 this week</small></strong>
                </article>
                <article className="stat-card">
                    <span>In progress</span>
                    <strong>4</strong>
                </article>
                <article className="stat-card">
                    <span>Due today</span>
                    <strong>2</strong>
                </article>
            </div>

            <section className="panel" aria-labelledby="upcoming-title">
                <h2 id="upcoming-title">Coming up</h2>
                <p className="panel-subtitle">A few things on your plate today.</p>
                <div className="task-list">
                    <div className="task-row">
                        <span className="task-check" aria-hidden="true" />
                        <div><strong>Review project proposal</strong><small>Today · Work</small></div>
                        <span className="status-pill">In progress</span>
                    </div>
                    <div className="task-row">
                        <span className="task-check" aria-hidden="true" />
                        <div><strong>Plan the weekly priorities</strong><small>Today · Personal</small></div>
                        <span className="status-pill">To do</span>
                    </div>
                    <div className="task-row">
                        <span className="task-check" aria-hidden="true" />
                        <div><strong>Send team update</strong><small>Tomorrow · Work</small></div>
                        <span className="status-pill complete">Done</span>
                    </div>
                </div>
            </section>
        </section>
    );
}

export default Dashboard;