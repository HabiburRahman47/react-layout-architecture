function Profile() {

    return (
        <section>
            <div className="page-heading">
                <p className="eyebrow">Account</p>
                <h1>My profile</h1>
                <p>Manage your personal information.</p>
            </div>
            <div className="profile-layout">
                <section className="panel profile-summary">
                    <div className="profile-avatar" aria-hidden="true">H</div>
                    <strong>Habib</strong>
                    <p>TaskFlow member</p>
                </section>
                <form className="panel profile-form">
                    <h2>Personal details</h2>
                    <p className="panel-subtitle">Your name and email address.</p>
                    <div className="profile-fields">
                        <label htmlFor="profile-name">Full name</label>
                        <input id="profile-name" type="text" defaultValue="Habib" />
                        <label htmlFor="profile-email">Email address</label>
                        <input id="profile-email" type="email" defaultValue="habib@example.com" />
                        <button className="button-primary" type="button">Save changes</button>
                    </div>
                </form>
            </div>
        </section>
    );
}

export default Profile;