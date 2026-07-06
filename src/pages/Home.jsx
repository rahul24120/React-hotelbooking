// import { useEffect, useState } from "react";
// import { getHotels } from "../services/api";
// import HotelCard from "../components/HotelCard";

// function Home() {

//     const [hotels, setHotels] = useState([]);

//     useEffect(() => {

//         getHotels()
//         .then((res)=>{

//             setHotels(res.data);
//         })
//         .catch(console.log);

//     },[]);

//     return (

//         <div className="container">

//             {
//                 hotels.map((hotel)=>(
//                     <HotelCard key={hotel.id} hotel={hotel}/>
//                 ))
//             }

//         </div>

//     );
// }

// export default Home;


import { useEffect, useState } from "react";
import { getHotels } from "../services/api";
import HotelCard from "../components/HotelCard";
import "./Home.css";

function Home() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await getHotels();

        console.log("API Response:", res.data);

        // Handle different API response formats
        if (Array.isArray(res.data.data)) {
          setHotels(res.data.data);
        } else if (Array.isArray(res.data.hotels)) {
          setHotels(res.data.hotels);
        } else if (Array.isArray(res.data.results)) {
          setHotels(res.data.results);
        } else {
          setHotels([]);
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load hotels.");
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  if (loading) {
    return <h2 className="loading">Loading...</h2>;
  }

  if (error) {
    return <h2 className="error">{error}</h2>;
  }

  return (
    <div className="container">
      {hotels.length > 0 ? (
        hotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))
      ) : (
        <h2 className="empty">No Hotels Found</h2>
      )}
    </div>
  );
}

export default Home;