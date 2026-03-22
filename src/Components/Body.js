import RestaurantCard from "./RestaurantCard";
//import resList from '../utils/mockData';
import { useState, useEffect } from 'react';
import Simmer from './Simmer'
import {Link} from 'react-router-dom'
function Body() {

   const [listOfRestaurants, setListOfRestaurants] = useState([]);

  const [filteredRestaurants, setFilteredRestaurants] = useState([]);

  const [searchText, setSearchText] = useState("")

  useEffect(() => {
    fetchData();
  }, [])

  let fetchData = async () => {
    const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=19.9615398&lng=79.2961468&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_");

    const jSon = await data.json();
    console.log(jSon.data.cards[4].card.card.gridElements.infoWithStyle.restaurants);

    setListOfRestaurants(jSon.data.cards[4].card.card.gridElements.infoWithStyle.restaurants);
    setFilteredRestaurants(jSon.data.cards[4].card.card.gridElements.infoWithStyle.restaurants);

  }
    
     return (listOfRestaurants.length === 0) ?
    <Simmer /> : (
      <div className="body-Container">
        <div className="res-search">
          <div className="searchFilter">
            <input type="text" className="searchBox"
              value={searchText}
              onChange={(e) => { setSearchText(e.target.value) }} />
            <button className="searchBtn"
              onClick={() => {
                const filteredRestaurants = listOfRestaurants.filter((res) => { return res.info.name.toLowerCase().includes(searchText.toLowerCase()); })
                setFilteredRestaurants(filteredRestaurants)
              
              }} >Search</button>
          </div>

          <div>
            <button onClick={() => {
              let filterLogic = listOfRestaurants.filter((res) => res.info.avgRating > 4)
              setFilteredRestaurants(filterLogic)

            }}>Top Rated Restaurant</button>
          </div>


        </div>
        <div className="res-container">
          {
            filteredRestaurants.map((restaurant) => (<Link className="l" to="/restaurants/:redID"><RestaurantCard key={restaurant.info.id} resData={restaurant} /></Link>))
          }
        </div>
      </div>
    )
}
export default Body;