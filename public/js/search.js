
document.addEventListener("DOMContentLoaded",function(){
    const ridesContainer=document.getElementById("ridesContainer");
    const searchForm=document.getElementById("searchForm");
    const ridesData=window.ridesData||[];
    
    renderRides(ridesData);
    // searchForm.addEventListener("submit",function(e){
    //     // e.preventDefault();
    //     // const fromValue=document.getElementById("from").value.trim();
    //     // const toValue=document.getElementById("to").value.trim();
    //     // const dateValue=document.getElementById("date").value;
    //     // const filteredRides=ridesData.filter(r=>{
    //     //     return (r.departure.includes(fromValue)&& r.destination.includes(toValue) && r.date===dateValue);
    //     // })
    //     renderRides(filteredRides);
    // })
    function renderRides(ridesData){
        // const ridesData=window.ridesData||[];
       ridesContainer.innerHTML="";
    if (!ridesData || ridesData.length === 0) {
        ridesContainer.innerHTML = `<p style="color:red; font-size:20px;">No published rides</p>`;
        return;
    }
    ridesData.forEach(r=>{
        const rideCard=document.createElement("div");
        rideCard.className="ride-card";
        // rideCard.style.border="1px solid #ccc";
        rideCard.style.borderRadius="10px";
        rideCard.style.padding="10px";
        rideCard.style.marginBottom="10px";
        rideCard.style.backgroundColor="rgba(128, 0, 128, 0.08)";
        rideCard.innerHTML=`
            <h3>${r.departure} -> ${r.destination}</h3> 
            <p><b>Date:</b> ${r.date} &nbsp;&nbsp; <b>Time:</b> ${r.time}</p>
            <p><b>Seats:</b> ${r.seats} | <b>Price:</b> ₹${r.price}</p>
            <form action="/rides/${r._id}/book" method="POST" class="book-ride-form">
                    <button type="submit" style="background-color:green; color:white; padding:8px 15px; border:none; border-radius:5px;">
                        Book Now
                    </button>
                </form>
         
        `;
        ridesContainer.appendChild(rideCard);


    })
    const bookingForms = document.querySelectorAll(".book-ride-form");
    bookingForms.forEach(form => {
        form.addEventListener("submit", async function (e) {
            e.preventDefault();

            try {
                const res = await fetch(this.action, {
                    method: "POST",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                });

                const data = await res.json();

                if (res.ok) {
                    alert("Booking successful!");
                    // window.location.href = "/bookings"; // Go to My Bookings page
                } else {
                    alert(data.message || "Error while booking ride");
                }
            } catch (err) {
                console.error(err);
                alert("Something went wrong!");
            }
        });
    });
    }

    
    
})