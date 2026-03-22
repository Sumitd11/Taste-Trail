import { useEffect } from "react"; 


const RestaurantMenu = ({addToCart}) =>{

   const menuItems = [
  { id: 1, name: "Puri Bhaji", price: 60 },
  { id: 2, name: "Pohe", price: 25 },
  { id: 3, name: "Samosa", price: 30 }
];
   const fetchMenu = async () =>{
   
    const data = await fetch("https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=19.9732594&lng=79.28646739999999&restaurantId=154891&catalog_qa=undefined&submitAction=ENTER");
   console.log(data);
     const cv =  JSON.stringify(data)

     console.log(typeof(cv),cv);
     const ob = JSON.parse(cv)
     
   console.log(typeof(ob),ob);
    

     
   }

    useEffect(()=>{
        fetchMenu();

   },[])
    return(
        <div className="menu">
          <h1>Name of the Restaurant</h1>
          <h2>Menu</h2>
          <ul>
           {menuItems.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>Price: ₹{product.price}</p>

          <button onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      ))}
          </ul>
          
        </div>
    )
}
export default RestaurantMenu;