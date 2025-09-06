import React, { useState,useEffect } from "react"
import { Link } from "react-router-dom"
import axios from "axios"

function BookingList() {
  const [pageNumber,setPageNumber]=useState(0);
  const [totalPages,setTotalPages]=useState(0);
  const pages=Array.from(Array(totalPages).keys());
  const [bookings,setBookings]=useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBookings = () => {
    setLoading(true);
    setError(null);
    axios.get(`http://localhost:5001/bookings?page=${pageNumber}`)
    .then((res)=>{
      setBookings(res.data.data);
      setTotalPages(res.data.total);
      setLoading(false);
    })
    .catch((error)=>{
      console.log(error);
      if (error.response && error.response.data && error.response.data.error) {
        setError(error.response.data.error); // Display specific error from backend
      } else {
        setError("Failed to fetch bookings. Please try again later.");
      }
      setLoading(false);
    });
  }

  const deleteBooking=(_id)=>{
    axios.delete("http://localhost:5001/bookings/delete-booking/"+_id)
    .then(()=>{
      console.log("Data successfully Deleted!");
      fetchBookings(); // Re-fetch data after deletion
    })
    .catch((error)=>{
      console.log(error)
    })
  }

  useEffect(()=>{
    fetchBookings();
  },[pageNumber]);

  if (loading) {
    return <div style={{padding:'30px', color:'white'}}><h1>Loading bookings...</h1></div>;
  }

  if (error) {
    return <div style={{padding:'30px', color:'red'}}><h1>{error}</h1></div>;
  }

  return (
    <div style={{padding:'30px',backgroundColor:'	#404040',color:'white',width:'1227px',height:'500px'}}> 
     <h1>Event Booking Information</h1><br />
     
    <div>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Customer Name</th>
            <th scope="col">Event Name</th>
            <th scope="col">Booking Date</th>
            <th scope="col">Seat Number</th>
            <th scope="col">Ticket Price</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((user)=>{
            return(
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.ename}</td>
                <td>{new Date(user.dates).toLocaleDateString()}</td>
                <td>{user.seatno}</td>
                <td>{user.price}</td>
                <td>
                  <Link className="btn btn btn-primary btn-sm me-2" to={"/edit-booking/"+ user._id}>Edit</Link>

                  <button className="btn btn-danger btn-sm" onClick={()=>deleteBooking(user._id)}>Delete</button>
                </td>
              </tr>
            )
          })}
        </tbody>

      </table>

      <div className="d-flex justify-content-center align-items-center">
        <button
          className="btn btn-primary btn-sm me-2"
          onClick={() => setPageNumber(pageNumber - 1)}
          disabled={pageNumber === 0}
        >
          Previous
        </button>
        {pages.map((pageIndex)=>(
          <button key={pageIndex}
            className={`btn btn-sm ${pageNumber === pageIndex ? 'btn-primary' : 'btn-outline-primary'} me-1`}
            onClick={()=>setPageNumber(pageIndex)}>
            {pageIndex+1}
          </button>
        ))}
        <button
          className="btn btn-primary btn-sm ms-2"
          onClick={() => setPageNumber(pageNumber + 1)}
          disabled={pageNumber >= totalPages - 1}
        >
          Next
        </button>
      </div>

    </div>
    </div>
  )
}
export default BookingList
