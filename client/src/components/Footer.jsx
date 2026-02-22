const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-brand">
                    <span className="brand-icon">⚡</span>
                    <span>CodeArena</span>
                </div>
                <p className="footer-text">
                    Built with 💜 &mdash; Practice coding, improve skills, climb the ranks.
                </p>
                <p className="footer-copy">
                    &copy; {new Date().getFullYear()} CodeArena. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
