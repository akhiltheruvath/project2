import { Link } from "react-router-dom";
import styles from "../styles/header.module.css";
import { useSelector } from "react-redux";

function Header() {

 const cart = useSelector(state => state.cart || state.productReducer?.cart || []);
  const cartCount = cart.reduce((sum, item) => {
    const count = item.quantity ?? 1;
    return sum + count; },0);



  return (
    <nav className={styles.navbar}>

      <div className={styles.container}>

        <Link className={styles.brand} to="/">ShopZone</Link>

        <div className={styles.menu}>
          <Link className={styles.link} to="/">Home</Link>
          <Link className={styles.link} to="/products">Products</Link>
          <Link className={styles.link} to="/cart">Cart 🛒{cartCount}</Link>
          <Link className={styles.link} to="/login">Login</Link>
        </div>

      </div>
    </nav>

    
  );
}

export default Header;

