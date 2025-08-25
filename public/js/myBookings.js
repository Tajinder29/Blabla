document.addEventListener("DOMContentLoaded", async function() {
    const container=document.getElementById("bookingsContainer");
    try{
        const res=await fetch("/bookings/api/my",{
            method:"GET",
            credentials:"include",
            headers:{
                "Content-Type":"application/json"
            }
        })
        const data=await res.json();
        if (!data.bookings || data.bookings.length === 0) {
      container.innerHTML = `<p>No bookings yet.</p>`;
      return;
    }
    container.innerHTML = "";
    data.bookings.forEach(b => {
        const ride=b.ride;
        const div=document.createElement("div");
        div.classList.add("booking-div");
        div.innerHTML=`<h3>${ride.departure} → ${ride.destination}</h3>
        <p>Date: ${ride.date} | Time: ${ride.time}</p>
        <p>Seats booked: ${b.seatsBooked} | Status: ${b.status}</p>
        ${
          b.status === "Active"
            ? `<button data-id="${b._id}" class="cancel-btn">Cancel</button>`
            : ""
        }`;
        container.appendChild(div);
    });
    document.querySelectorAll(".cancel-btn").forEach(btn=>{
        btn.addEventListener("click",async()=>{
            const id=btn.getAttribute("data-id");
            const resp=await fetch(`/bookings/${id}/cancel`,{
                method:"POST",
                credentials:"include",
                headers:{
                    "Content-Type":"application/json"
                }
            })
            if(resp.ok){
                alert("Booking cancelled");
                location.reload();
            }else{
                const errData=await resp.json();
                alert(errData.message || "Error cancelling booking");
            }
        })
    })
    }
    catch(err){
        console.error(err);
        container.innerHTML = `<p>Error loading bookings.</p>`;
    }

});