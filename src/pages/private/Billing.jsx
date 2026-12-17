function Billing() {
    return (
        <section>
            <div className="page-heading">
                <p className="eyebrow">Account</p>
                <h1>Billing</h1>
                <p>Manage your plan and payment details.</p>
            </div>
            <section className="panel billing-card">
                <div>
                    <span className="plan-label">Current plan</span>
                    <h2>Free plan</h2>
                    <p className="plan-price">$0 <span>/ month</span></p>
                    <p className="panel-subtitle">Simple task management for personal use.</p>
                </div>
                <button className="button-secondary" type="button">Manage plan</button>
            </section>
            <div className="billing-details">
                <section className="panel">
                    <h2>Payment method</h2>
                    <p>No payment method is needed for your current plan.</p>
                </section>
                <section className="panel">
                    <h2>Billing history</h2>
                    <p>Your invoices and past payments will appear here.</p>
                </section>
            </div>
        </section>
    )
}

export default Billing