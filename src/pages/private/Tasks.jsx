function Tasks() {
    return (
        <section>
            <div className="page-heading">
                <p className="eyebrow">Your workspace</p>
                <h1>My tasks</h1>
                <p>Keep track of what needs to get done.</p>
            </div>
            <section className="panel" aria-labelledby="today-title">
                <h2 id="today-title">Today <span className="panel-subtitle"> · 3 tasks</span></h2>
                <div className="task-list">
                    <div className="task-row">
                        <span className="task-check" aria-hidden="true" />
                        <div><strong>Review project proposal</strong><small>Work · Due 10:30 AM</small></div>
                        <span className="status-pill">In progress</span>
                    </div>
                    <div className="task-row">
                        <span className="task-check" aria-hidden="true" />
                        <div><strong>Plan the weekly priorities</strong><small>Personal · Due 1:00 PM</small></div>
                        <span className="status-pill">To do</span>
                    </div>
                    <div className="task-row">
                        <span className="task-check" aria-hidden="true" />
                        <div><strong>Send team update</strong><small>Work · Due 4:00 PM</small></div>
                        <span className="status-pill complete">Done</span>
                    </div>
                </div>
            </section>
        </section>
    );
}

export default Tasks;