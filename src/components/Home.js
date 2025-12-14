import banner1 from "../images/banner-watch4.webp"
import banner2 from "../images/banner-watch3.jpg"
import image1 from "../images/products/watch1.jpeg"
import image2 from "../images/products/watch2.jpeg"
import image3 from "../images/products/watch3.jpeg"
import image4 from "../images/products/watch4.jpeg"
import image5 from "../images/products/watch5.jpeg"

import image6 from "../images/collections/watch1.jpeg"
import image7 from "../images/collections/watch2.jpeg"
import image8 from "../images/collections/watch3.jpeg"
import image9 from "../images/collections/watch4.jpeg"
import image10 from "../images/collections/watch5.jpeg"
import image11 from "../images/collections/watch6.jpeg"
import image12 from "../images/collections/watch10.jpeg"
import image13 from "../images/collections/watch8.jpeg"
import image14 from "../images/collections/watch11.jpeg"

import image15 from "../images/collections/watch7.jpeg"
import adds from "../images/img-add/watch-add.jpg"

import styles from "../styles/home.module.css"





function Home() {
  return (
    <div>



      <div style={{boxShadow:"0px 0px 2px"}} className="container-fluid py-2 mt-3 border text-center">
  <div className="row ">
    <div className="col  ">
      All
    </div>
    <div className="col  ">
      Mobiles
    </div>
    <div className="col">
      Electronics
    </div>
     <div className="col">
      Fashion
    </div>
     <div className="col">
      Books
    </div>
     <div className="col">
      New Releases
    </div>
     <div className="col">
      Sell
    </div>
     <div className="col">
     
    </div>
  </div>
</div>





{/* ------------------------------------------ */}



<div className="container border p-3 my-3">
 
    <img
      src={banner1}
      className="img-fluid w-100"
      alt="banner"
    />
  
</div>



{/* ------------------------------------------------------------- */}


<div className="container-fluid">

  <h3>Featured Products</h3>
  
  <div className="row   ">
    <div className="col-6 col-sm-4 col-md-3 col-lg-2 m-3 ">

      <div className="card h-100" style={{width: "15rem"}}>
  <img src={image1} className="card-img-top" alt="..."/>
  <div className="card-body">
   <h5 className="card-title">casio</h5>
    <button className={styles.buyBtn}>buy now</button>
  </div>
</div>

    </div>


     <div className="col-6 col-sm-4 col-md-3 col-lg-2 m-3">

      <div className="card" style={{width: "15rem"}}>
  <img src={image2} className="card-img-top" alt="..."/>
  <div className="card-body">
   <h5 className="card-title">Raddo</h5>
   <button className={styles.buyBtn}>buy now</button>
  </div>
</div>

    </div>

    



    <div className="col-6 col-sm-4 col-md-3 col-lg-2 m-3">

      <div className="card" style={{width: "15rem"}}>
  <img src={image3} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Fossil</h5>
   <button className={styles.buyBtn}>buy now</button>
  </div>
</div>

    </div>

    <div className="col-6 col-sm-4 col-md-3 col-lg-2 m-3">

      <div className="card" style={{width: "15rem"}}>
  <img src={image4} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Casio illuminator</h5>
  <button className={styles.buyBtn}>buy now</button>
  </div>
</div>



    </div>

    <div className="col-6 col-sm-4 col-md-3 col-lg-2 m-3">


      <div className="card" style={{width: "15rem"}}>
  <img src={image5} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Rolex</h5>
    <button className={styles.buyBtn}>buy now</button>
  </div>
</div>






    </div>

  </div>
</div>






{/* --------------------------------------------------------- */}



<div className="container-fluid border  p-4">
  <img style={{width:"100%",height:"100%",objectFit:"cover"}} src={banner2}  alt=""></img>

</div>

{/* ------------------------------------------------- */}

    
<div className="container">
  <div className="row mt-2">

    <div className="col">


      <div className="card mb-3" style={{maxWidth:"540px"}}>
  <div className="row g-0">
    <div className="col-md-4">
      <img src={image14} className="img-fluid rounded-start" alt="..."/>
    </div>
    <div className="col-md-8">
      <div className="card-body">
        <h5 className="card-title">Rolex</h5>
        <p className="card-text">Rolex is a premium Swiss watch known for luxury, precision, and durability.</p>
        <p className="card-text"><small className="text-body-secondary">Last updated 3 mins ago</small></p>
      </div>
    </div>
  </div>
</div>

    </div>


    <div className="col">
      <div className="card mb-3" style={{maxWidth:"540px"}}>
  <div className="row g-0">
    <div className="col-md-4">
      <img src={image15} className="img-fluid rounded-start" alt="..."/>
    </div>
    <div className="col-md-8">
      <div className="card-body">
        <h5 className="card-title">Raddo</h5>
        <p className="card-text">Rado is a premium Swiss watch brand known for its ceramic design and scratch-resistant quality</p>
        <p className="card-text"><small className="text-body-secondary">Last updated 3 mins ago</small></p>
      </div>
    </div>
  </div>
</div>

    </div>









  </div>

</div>

{/* -------------------------------------------------- */}

<div className="container-fluid ">
  <div className="row">

{/* ----------------------------------------------------------- */}

    <div style={{boxShadow:"0px 0px 5px"}} className="col-12 col-lg-4 mt-3 border m-3 ">

      <div className="container-fluid ">
        <div className="row g-2">
         <h2>Premium collections</h2>
          <div className="col-6 p-1 "> 

            <div className="card m-0 text-center">
  <div className={styles.product_img}>  <img src={image6} className="card-img-top p-2 " alt="..."/> </div> 
    <div>Rolex</div>
     <div className={styles.off_text} >up to 5% off</div>
 
</div>

          </div>
{/* ------------------------------------------------------------ */}
          <div className="col-6 p-1 ">

             <div className="card text-center">
    <div className={styles.product_img}> <img src={image7} className="card-img-top p-2" alt="..."/> </div>
  <div>casio</div>
     <div className={styles.off_text} >up to 30% off</div>
</div>

          </div>
{/* --------------------------------------------------------------- */}
          <div className="col-6 p-1 ">

             <div className="card text-center">
  <div className={styles.product_img}> <img src={image8} className="card-img-top p-2" alt="..."/> </div>  
  <div>Tissot</div>
     <div className={styles.off_text} >up to 20% off</div>
</div>

          </div>
{/* --------------------------------------------------------------------- */}
          <div className="col-6 p-1 ">

             <div className="card text-center ">
  <div className={styles.product_img}> <img src={image9} className="card-img-top p-2" alt="..."/>  </div> 
  <div>Hublot</div>
     <div className={styles.off_text} >up to 15% off</div>
</div>

          </div>
   {/* ------------------------------------------------------------------------        */}
        </div>
      </div>


    </div>

  {/* -------------------------------------------------------------------------------   */}



    <div style={{boxShadow:"0px 0px 5px"}} className="col-12 col-lg-4 border m-3  mt-3">


       <div className="container-fluid">
        <div className="row g-3">
          <h2>wrist watches</h2>

          <div className="col-6 "> 

            <div className="card text-center">
  <div className={styles.product_img}>  <img src={image10} className="card-img-top p-2" alt="..."/> </div>
   <div>G-Shok</div>
     <div className={styles.off_text}>up to 50% off</div>
</div>

          </div>
{/* ------------------------------------------------------------ */}
          <div className="col-6  ">

             <div className="card text-center">
    <div className={styles.product_img}>    <img src={image11} className="card-img-top p-2" alt="..."/> </div>
   <div>Fossil</div>
     <div className={styles.off_text} >up to 20% off</div>
</div>

          </div>
{/* --------------------------------------------------------------- */}
          <div className="col-6  ">
 
             <div className="card text-center ">
  <div className={styles.product_img}>    <img src={image12} className="card-img-top p-2" alt="..."/> </div>
  <div>Tag hueer</div>
     <div className={styles.off_text} >up to 30% off</div>
</div>

          </div>
{/* --------------------------------------------------------------------- */}
          <div className="col-6  ">

             <div className="card text-center ">
  <div className={styles.product_img}>    <img src={image13} className="card-img-top p-2" alt="..."/> </div>
   <div>Bvlgari</div>
     <div className={styles.off_text} >up to 10% off</div>
</div>

          </div>
   {/* ------------------------------------------------------------------------        */}
        </div>
      </div>


    </div>



{/* ---------------------------------------------------------------------- */}
    <div className="col-12 col-lg-3 mt-3">
<img style={{width:"100%",height:"696px",objectFit:"cover"}} className="img-fluid " src={adds} alt="" ></img>
    </div>

  {/* -----------------------------------------   */}
  </div>
</div>






{/* ------------------------------- */}









</div>
  );
}

export default Home;

