import './Pages.css';

const Contact = () => {
    return (
        <div className="page-container contact-page">
            <h1 className="page-title">Get In Touch</h1>
            <p className="contact-subtitle">Feel free to reach out across any of these platforms.</p>
            <div className="contact-card-container">
                <div className="contact-card">
                    <div className="contact-item">
                        <h3 className="contact-label">Email</h3>
                        <p className="contact-value">dummy.developer@example.com</p>
                    </div>
                    <div className="contact-item">
                        <h3 className="contact-label">Facebook</h3>
                        <p className="contact-value">
                            <a href="https://facebook.com/dummy" target="_blank" rel="noreferrer">facebook.com/dummy</a>
                        </p>
                    </div>
                    <div className="contact-item">
                        <h3 className="contact-label">Instagram</h3>
                        <p className="contact-value">
                            <a href="https://instagram.com/dummy" target="_blank" rel="noreferrer">@dummy_developer</a>
                        </p>
                    </div>
                    <div className="contact-item">
                        <h3 className="contact-label">Address</h3>
                        <p className="contact-value">123 Virtual Lane, Tech City, TC 99999</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
