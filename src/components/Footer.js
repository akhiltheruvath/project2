import styles from "../styles/footer.module.css";

function Footer() {
  

    return (
        <footer className={styles.footerMain}>
            <div className={styles.footerContainer}>

                {/* 1. About/Brand Section */}
                <div className={styles.footerSection}>
                    <h3 className={styles.sectionTitle}>ShopZone</h3>
                    <p className={styles.sectionText}>
                        Your one-stop destination for the best online shopping experience. Quality products at unbeatable prices.
                    </p>
                </div>

                {/* 2. Quick Links Section */}
                <div className={styles.footerSection}>
                    <h3 className={styles.sectionTitle}>Quick Links</h3>
                    <ul className={styles.linkList}>
                        <li><a href="/home" className={styles.footerLink}>Home</a></li>
                        <li><a href="/products" className={styles.footerLink}>Products</a></li>
                        <li><a href="/about" className={styles.footerLink}>About Us</a></li>
                        <li><a href="/contact" className={styles.footerLink}>Contact</a></li>
                    </ul>
                </div>

                {/* 3. Useful Links Section */}
                <div className={styles.footerSection}>
                    <h3 className={styles.sectionTitle}>Help & Support</h3>
                    <ul className={styles.linkList}>
                        <li><a href="/faq" className={styles.footerLink}>FAQ</a></li>
                        <li><a href="/shipping" className={styles.footerLink}>Shipping Information</a></li>
                        <li><a href="/returns" className={styles.footerLink}>Returns & Policy</a></li>
                        <li><a href="/myaccount" className={styles.footerLink}>My Account</a></li>
                    </ul>
                </div>

                {/* 4. Contact Section */}
                <div className={styles.footerSection}>
                    <h3 className={styles.sectionTitle}>Contact Us</h3>
                    <p className={styles.contactInfo}>
                        <i className="fa fa-map-marker"></i> New Delhi, India
                    </p>
                    <p className={styles.contactInfo}>
                        <i className="fa fa-envelope"></i> support@shopzone.com
                    </p>
                    <p className={styles.contactInfo}>
                        <i className="fa fa-phone"></i> +91 98765 43210
                    </p>
                </div>

            </div>

        </footer>
    );
}

export default Footer;