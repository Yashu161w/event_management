import React,{ useEffect,useState } from "react"
import { useParams,useNavigate } from "react-router-dom"
import axios from "axios"

function EditBooking() {
  const[userForm,setUserForm]=useState({
    name: "",
    ename: "",
    dates:"",
    seatno: "",
    price: ""
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);

  let params=useParams();
  let navigate=useNavigate();
  const inputsHandler=(e)=>{
    setUserForm((prevNext)=>({
      ...prevNext,
      [e.target.name]: e.target.value,
    }))
  }
  const onUpdate=(e)=>{
    e.preventDefault();
    setIsUpdating(true);
    axios.put("http://localhost:4000/bookings/update-booking/"+params.id,{
      name:userForm.name,
      ename:userForm.ename,
      dates:userForm.dates,
      seatno:userForm.seatno,
      price:userForm.price,
    })
    .then((res)=>{
      console.log({status:res.status});
      navigate("/booking-list")
    })
    .catch(err => {
      console.error("Failed to update booking:", err);
      setError("Failed to update booking. Please try again.");
      setIsUpdating(false);
    });
  };
  useEffect(()=>{
    setLoading(true);
    axios.get("http://localhost:4000/bookings/get-booking/"+params.id)
    .then((res)=>{
      // Format the date to YYYY-MM-DD for the input field
      const formattedDate = res.data.data.dates ? new Date(res.data.data.dates).toISOString().split('T')[0] : "";
      setUserForm({
        name:res.data.data.name,
        ename:res.data.data.ename,
        dates:formattedDate,
        seatno:res.data.data.seatno,
        price:res.data.data.price,
      });
      setLoading(false);
    })
    .catch(err => {
      console.error("Error fetching booking:", err);
      setError("Could not load booking data.");
      setLoading(false);
    });
  },[params.id])

  if (loading) {
    return <div style={{padding:'30px', color:'white'}}><h1>Loading...</h1></div>;
  }

  if (error && !isUpdating) { // Don't show initial load error if an update error occurs
    return <div style={{padding:'30px', color:'red'}}><h1>{error}</h1></div>;
  }

  return (
    <div style={{padding:"30px",backgroundColor:'	#404040',color:'white',width:'1227px',height:'500px'}}>
      <h1>Edit Bookings</h1>

      <div>
        <div className="form-wrapper">
          <form onSubmit={onUpdate}>
            {error && isUpdating && <div className="alert alert-danger">{error}</div>}
            <div className="mb-3">
              <label className="form-label">Customer Name</label>
              <input type="text" name="name" className="form-control" id="name" value={userForm.name} onChange={inputsHandler} />
            </div>

            <div className="mb-3">
              <label className="form-label">Event Name</label>
              <input type="text" name="ename" className="form-control" id="ename" value={userForm.ename} onChange={inputsHandler} />
            </div>

            <div className="mb-3">
              <label className="form-label">Booking Date</label>
              <input type="date" name="dates" className="form-control" id="dates" value={userForm.dates} onChange={inputsHandler} />
            </div>

            <div className="mb-3">
              <label className="form-label">Seat Number</label>
              <input type="number" name="seatno" className="form-control" id="seatno" value={userForm.seatno} onChange={inputsHandler} />
            </div>

            <div className="mb-3">
              <label className="form-label">Ticket Price</label>
              <input type="number" name="price" className="form-control" id="price" value={userForm.price} onChange={inputsHandler} />
            </div>

            <div className="mb-3">
              <button type="submit" className="btn btn-primary" disabled={isUpdating}>
                {isUpdating ? "Updating..." : "Update"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
export default EditBooking