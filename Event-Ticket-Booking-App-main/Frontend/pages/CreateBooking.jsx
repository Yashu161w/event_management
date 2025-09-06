import React, { useState } from "react";
import axios from "axios"
import { useNavigate } from "react-router-dom";

function CreateBooking() {
  const [userForm,setUserForm]=useState({
    name: "",
    ename: "",
    dates:"",
    seatno: "",
    price: "",

  });

  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const inputsHandler=(e)=>{
    const { name, value } = e.target;
    if (name === "dates") {
      // Attempt to parse DD-MM-YYYY to YYYY-MM-DD for the input type="date"
      const parts = value.match(/(\d{2})-(\d{2})-(\d{4})/);
      if (parts) {
        const formattedDate = `${parts[3]}-${parts[2]}-${parts[1]}`;
        setUserForm((prev) => ({
          ...prev,
          [name]: formattedDate,
        }));
      } else {
        // If not in DD-MM-YYYY, just set the value as is (e.g., if user uses date picker)
        setUserForm((prev) => ({
          ...prev,
          [name]: value,
        }));
      }
    } else {
      setUserForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  }
  const onSubmit=(e)=>{
    e.preventDefault();
    // Basic validation
    if (!userForm.name || !userForm.ename || !userForm.dates || !userForm.seatno || !userForm.price) {
      setError("All fields are required.");
      return;
    }
    setError("");
    setIsSubmitting(true);

    axios.post("http://localhost:5001/bookings/create-booking", userForm, {
      headers: {
        'x-auth-token': localStorage.getItem('token') // Assuming token is stored in localStorage
      }
    })
    .then((res)=>{
      navigate("/booking-list");
    })
    .catch(err => {
      console.error("Failed to create booking:", err);
      if (err.response && err.response.data) {
        if (err.response.data.error) { // For errors from bookingroutes.js
          setError(err.response.data.error);
        } else if (err.response.data.msg) { // For errors from auth.js
          setError(err.response.data.msg);
        } else {
          setError("Failed to create booking. Please try again.");
        }
      } else {
        setError("Failed to create booking. Please try again.");
      }
    })
    .finally(() => {
      setIsSubmitting(false);
    });
  }
  return(
    <div>
      <div className='form-wrapper' style={{padding:"30px",backgroundColor:'	#404040',color:'white',width:'1227px',height:'500px'}}>
        <h2>Create New Booking</h2>
        <form onSubmit={onSubmit}>
          {error && <div className="alert alert-danger">{error}</div>}
          <div className='mb-3'>
            <label className='form-label'>Customer Name</label>
            <input type="text" name="name" id="name" className='form-control' value={userForm.name} onChange={inputsHandler} />
          </div>
          <div className='mb-3'>
            <label className='form-label'>Event Name</label>
            <input type="text" name="ename" id="ename" className='form-control' value={userForm.ename} onChange={inputsHandler} />
          </div>
          <div className='mb-3'>
            <label className='form-label'>Booking Date</label>
            <input type="date" name="dates" id="dates" className='form-control' value={userForm.dates} onChange={inputsHandler} />
          </div>

          <div className='mb-3'>
            
            <label className='form-label'>Seat Number</label>
            <input type="number" name="seatno" id="seatno" className='form-control' value={userForm.seatno} onChange={inputsHandler} />
          </div>

          <div className='mb-3'>
            <label className='form-label'>Ticket Price</label>
            <input type="number" name="price" id="price" className='form-control' value={userForm.price} onChange={inputsHandler} />
          </div>

          <div className='mb-3'>
            <button type="submit" className='btn btn-primary' disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "ADD BOOKING"}
            </button>
          </div>
          </form>
      </div>
    </div>
  )
}
export default CreateBooking