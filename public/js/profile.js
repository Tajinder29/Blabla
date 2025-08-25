document.addEventListener("DOMContentLoaded",async function(){
    const token = localStorage.getItem("token");
    if(!token){
        alert("Please login first!");
        window.location.href = "/login";
        return;
    }
    fetch("/auth/me",{
        method: "GET",
        headers:{
             "Authorization": "Bearer " + token
        }
    })
    .then(res=>{
        if(!res.ok){
            throw new Error("Failed to fetch user data");
        }
        return res.json();
    })
    .then(data=>{
        document.getElementById("profileName").textContent = data.username;
        document.getElementById("profileEmail").textContent = data.email;
    })
    .catch(err=>{
        console.error(err);
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        window.location.href = "/login";
    });




    document.getElementById("logoutBtn").addEventListener("click",function(){
        localStorage.removeItem("token");
        window.location.href = "/login";
    });
    
const bookingDiv=document.getElementById("bookingDiv");
bookingDiv.addEventListener("click", function() {
    window.location.href = "/booking";
});

    const myRidesCard =document.getElementById("myRidesCard");
    const myRidesSection = document.getElementById("myRidesSection");
    let Ridevisible=false;
    const editRideModal = new bootstrap.Modal(document.getElementById("editRideModal"));
    const editForm = document.getElementById("editRideForm");

    let currentRideId = null;
    myRidesCard.addEventListener("click",async function(){
        if(Ridevisible){
            myRidesSection.style.display="none";
            Ridevisible=false;
            return;
        }
        try{
            const response=await fetch("/rides/api/my");
            const result=await response.json();
            if (result.rides.length === 0) {
                myRidesSection.innerHTML = `<p style="text-align:center;">No published rides</p>`;
            } else {
                myRidesSection.innerHTML = `
                    <h3 style="text-align:center;">My Rides</h3>
                    ${result.rides.map(r => `
                        <div class="ride-card">
                            <h2>${r.departure} -> ${r.destination}</h2>
                            <span>Date: ${r.date}</span> at <span>Time: ${r.time}</span>
                            <p>Seats: ${r.seats}, Price: ${r.price}</p>
                            <div>
                                <button class="btn btn-primary btn-sm edit-btn" data-id="${r._id}">Edit</button>
                                <button class="btn btn-danger btn-sm delete-btn" data-id="${r._id}">Delete</button>
                            </div>
                        </div>

                    `).join("")}
                `;


                document.querySelectorAll(".edit-btn").forEach(button=>{
                    button.addEventListener("click",async function() {
                        currentRideId=this.dataset.id;
                        const res=await fetch(`/rides/api/${currentRideId}`);
                        const ride=await res.json();
                         document.getElementById("editDeparture").value = ride.departure;
                        document.getElementById("editDestination").value = ride.destination;
                        document.getElementById("editDate").value = ride.date;
                        document.getElementById("editTime").value = ride.time;
                        document.getElementById("editSeats").value = ride.seats;
                        document.getElementById("editPrice").value = ride.price;

                        editRideModal.show();
                    })
                })
                
                document.querySelectorAll(".delete-btn").forEach(button=>{
                    button.addEventListener("click",async function () {
                        const rideId=this.dataset.id;
                        if(confirm("Are you sure you want to delete this ride?")){
                            const res=await fetch(`/rides/api/${rideId}`,{
                                method:"DELETE"
                            });
                            if(res.ok){
                                alert("Ride deleted successfully!");
                                location.reload();
                            }else {
                                alert("Failed to delete ride");
                            }
                        }
                        
                    })
                })
            }
            myRidesSection.style.display="block";
            Ridevisible=true;

        }
        catch(err){
            console.error(err);
            alert("Failed to load your rides");
        }
    })

    editForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const updatedRide = {
            departure: document.getElementById("editDeparture").value,
            destination: document.getElementById("editDestination").value,
            date: document.getElementById("editDate").value,
            time: document.getElementById("editTime").value,
            seats: document.getElementById("editSeats").value,
            price: document.getElementById("editPrice").value
        };

        try {
            const res = await fetch(`/rides/api/${currentRideId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedRide)
            });

            if (res.ok) {
                alert("Ride updated successfully!");
                editRideModal.hide();
                location.reload();
            } else {
                alert("Failed to update ride");
            }
        } catch (err) {
            console.error(err);
            alert("Something went wrong");
        }
    });


})