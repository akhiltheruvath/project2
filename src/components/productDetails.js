import { useSelector } from "react-redux";
import { useParams} from "react-router-dom"
import { useNavigate } from "react-router-dom";
import styles from "../styles/productdetails.module.css"
function ProductDetails(){


    const navigate = useNavigate();



    const {id}=useParams();
    const products = useSelector(state => state.productReducer.products)

    const product =products.find((p)=>p.id === Number (id));

    return(
       <div className={styles.container}>

  <div className={styles.imageBox}>
    <img src={product.image} alt="" className={styles.productImage} />
  </div>

  <div className={styles.infoBox}>
    <h2 className={styles.title}>{product.title}</h2>

    <p className={styles.description}>
      <strong>Description:</strong> {product.description}
    </p>

    <p className={styles.price}>
      <strong>Price:</strong> ${product.price}
    </p>

    <div className={styles.buttonRow}>
      <button className={styles.button} onClick={() => navigate('/products')}>
        Back
      </button>

      <button className={`${styles.button} ${styles.buyBtn}`}>
        Buy Now
      </button>
    </div>
  </div>
</div>

    )
}
export default ProductDetails