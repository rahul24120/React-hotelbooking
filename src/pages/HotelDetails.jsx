import { useParams } from "react-router-dom";

function HotelDetails() {
  const { id } = useParams();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Hotel Details</h2>
      <p>Hotel ID: {id}</p>
    </div>
  );
}

export default HotelDetails;