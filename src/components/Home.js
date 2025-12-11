import image from "../images/watch4.jpeg"
import image1 from "../images/watch5.jpeg"
import image2 from "../images/watch1.jpeg"
import banner1 from "../images/banner-watch4.webp"
import banner2 from "../images/banner-watch3.jpg"
import productimg1 from "../images/product-img1.avif"
import productimg2 from "../images/product-img-10.jfif"
import styles from "../styles/home.module.css"


function ProductGrid() {
  return (
    <div>


  <div className="container border mt-3  p-4">
  <img style={{width:"100%",height:"100%",objectFit:"cover"}} src={banner1}  alt=""></img>

</div>






   <div className="container-fluid my-2">
  <h4 className="mb-3">Featured Products</h4>

  <div className="row g-2">
    
      <div  className="col-3 col-lg-3">
        <div className="card p-2 h-80 ">
          <img src={image} alt="" className="card-img-top "/>
          <div className="card-body text-center p-2">
            <h6 className="small">Casio</h6>
            <p className="fw-bold mb-1">up to 10%</p>
          </div>
        </div>
      </div>

       <div  className="col-3">
        <div className="card h-80 p-2">
           <img src={image1} width={50} className="card-img-top" alt={""}/>
          <div className="card-body text-center p-2">
            <h6 className="small">Raddo</h6>
            <p className="fw-bold mb-1">up to 20%</p>
          </div>
        </div>
      </div>

       <div  className="col-3">
        <div className="card h-100 p-2">
          <img src={image2} width={50} className="card-img-top" alt={""} />
          <div className="card-body text-center p-2">
            <h6 className="small">Casio</h6>
            <p className="fw-bold mb-1">Up to 15%</p>
          </div>
        </div>
      </div>

      
    
  </div>
 
</div>




<div className="container-fluid border  p-4">
  <img style={{width:"100%",height:"100%",objectFit:"cover"}} src={banner2}  alt=""></img>

</div>



    <div className="row g-3 mt-3">
 
 <div  className=" col-lg-5 ">
        <div className="card p-3  ">
          <img
        src={productimg1}
        alt={""}
        className={`img-fluid ${styles.productImg}`} 
      />
          <div className="card-body text-center p-2">
            <h6 className="small">Casio</h6>
            <button className={styles.purchasebtn}>Check out</button>
          </div>
        </div>
      </div>

 <div  className=" col-lg-5 ">
        <div className=" card p-3 ">
          <img
        src={productimg2}
        alt={""} 
        className={`img-fluid ${styles.productImg}`} 
      />
          <div className="card-body text-center p-2">
            <h6 className="small">Casio</h6>
            
            <button className={styles.purchasebtn}>Check out</button>
          </div>
        </div>
      </div>


      






</div>





</div>
  );
}

export default ProductGrid;

