import { Link } from "react-router-dom";
import styles from "../styles/header.module.css";

function Header() {
  return (
    <nav className={styles.navbar}>

      <div className={styles.container}>

        <Link className={styles.brand} to="/home">ShopZone</Link>

        <div className={styles.menu}>
          <Link className={styles.link} to="/">Home</Link>
          <Link className={styles.link} to="/products">Products</Link>
          <Link className={styles.link} to="/cart">Cart 🛒</Link>
          <Link className={styles.link} to="/login">Login</Link>
        </div>

      </div>
    </nav>

    
  );
}

export default Header;

