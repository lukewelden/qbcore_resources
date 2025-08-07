const driverTab = document.getElementById("tab-driver");
driverTab.style.display = "none";

const pickMeUpButton = document.getElementById("pick-me-up");
const statusText = document.getElementById("pickup-status");
const requestText = document.getElementById('incoming-request');
let rideRequested = false;

//looking at the number of taxt drivers and if 0 then don't allow people to click pick me up.

SetupDrivers = function(data) {
    $(".lawyers-list").html("");
    var taxi = data || [];
	
	const pickMeUpButton = document.getElementById('pick-me-up');
	
	if (taxi.length > 0) {

        // Enable the button if there are drivers
        pickMeUpButton.disabled = false;
        pickMeUpButton.style.backgroundColor = '#fab81b'; // Ensure the button shows correct color
        pickMeUpButton.style.cursor = 'pointer';  // Ensure the cursor is normal
    } else {

        // Disable the button if no drivers
        pickMeUpButton.disabled = true;
        pickMeUpButton.style.backgroundColor = '#555'; // Update the button to disabled color
        pickMeUpButton.style.cursor = 'not-allowed';  // Change cursor for disabled state
		pickMeUpButton.textContent = "No Drivers Available";
    }
	
	
}



window.addEventListener("message", function (event) {
    
	// Event for loading initial taxi duties and if it should show multiple tabs
	if (event.data.app === "downtown-cab" && event.data.action === "LoadJobStatus") {	

		if (event.data.job === "Taxi" && event.data.onDuty === true) {
			// Hide the driver tab if not a taxi job or not on duty
			driverTab.style.display = "block";
		}
		else {
			
			driverTab.style.display = "none";
		}
		
		requestText.style.display = "none";
		
		if (rideRequested === true) {
            statusText.style.display = "block";
            statusText.textContent = "Awaiting Driver Acceptance...";
            pickMeUpButton.textContent = "Cancel";
        } else {
            statusText.style.display = "none";
            pickMeUpButton.textContent = "Pick Me Up";
        }
	
	}
	
	if (event.data.app === "downtown-cab" && event.data.action === "UpdateRequests") {
        const requests = event.data.data;
        const list = document.querySelector(".driver-requests"); // rename to .driver-request-list maybe
        list.innerHTML = "";
		
		

        requests.forEach(req => {
			if (req) {
				
				/*console.log("Request data:", JSON.stringify(req, null, 2)); */
				/*console.log("Coordinates:", JSON.stringify(req.coords)); */
				
				const div = document.createElement("div");
				div.classList.add("driver-request"); // Changed to singular for each request
				div.setAttribute("data-id", req.id);
				div.innerHTML = `
					<div class="request-info">
						<strong>${req.name}</strong>
						<strong>${req.streetname}</strong>
					</div>
					<br>
					<button class="accept-btn">Accept Job</button>
				`;
				list.appendChild(div);
			}
		});

        list.addEventListener('click', function (event) {
            if (event.target && event.target.classList.contains('accept-btn')) {
				
				const requestElement = event.target.closest('.driver-request');
				
                const customerId = requestElement.getAttribute('data-id');
			
				const filteredRequests = requests.filter(req => req !== null);
				
				const customerRequest = filteredRequests.find(req => req.id === parseInt(customerId, 10));
				const coords = customerRequest.coords;

                // Make a POST request to accept the job
                fetch('https://qb-phone/AcceptRide', {
                    method: 'POST',
                    body: JSON.stringify({ customerId,coords })
                }).then(response => response.json())
                  .then(data => {
                      // Handle server response (if needed)
                      //console.log('Job accepted:', data);
                  }).catch(error => {
                      //console.error('Error accepting job:', error);
                  });
            }
        });
    }
	
	if (event.data.app === "downtown-cab" && event.data.action === "CancelRequest") {
		
		
	}
	
	
	if (event.data.app === "downtown-cab" && event.data.action === "Accepted-Return-Default") {
		
		statusText.style.display = "none";
        pickMeUpButton.textContent = "Pick Me Up";
        rideRequested = false;
		
	}
	
		
	
	
	
    
});

// showing multiple tabs or whether it should be one.

const tabs = document.querySelectorAll('.cab-tab');
tabs.forEach(tab => {
	tab.addEventListener('click', () => {
		tabs.forEach(t => t.classList.remove('active'));
		tab.classList.add('active');

		// You can swap views/content based on tab clicked
		const isCustomer = tab.id === 'tab-customer';
		const isDriver = tab.id === 'tab-driver';
		
		// Toggle visibility based on the active tab
        document.getElementById('pick-me-up').style.display = isCustomer ? 'inline-block' : 'none'; // Only show "Pick Me Up" button in the customer tab
        document.getElementById('driver-requests-container').style.display = isDriver ? 'block' : 'none'; // Show driver requests only in the driver tab
        document.getElementById('customer-text').style.display = isDriver ? 'none' : 'inline-block'; // Show customer text in the customer tab
		
		document.getElementById('incoming-request').style.display = isDriver ? 'display' : 'none'; // Show customer text in the customer tab
		document.getElementById('incoming-request').style.display = isCustomer ? 'display' : 'block'; // Show customer text in the customer tab
        
        // Show the pickup-status only when on the customer tab and the ride has been requested
        if (isCustomer) {
            document.getElementById('pickup-status').style.display = rideRequested ? 'block' : 'none';
        } else {
            document.getElementById('pickup-status').style.display = 'none'; // Hide in driver tab
        }
		
		

		
		
		const body = document.querySelector('body'); // Or another parent element if needed
        if (isDriver === 'tab-driver') {
            body.classList.add('driver-tab-active');  // Activate driver tab styles
        } else {
            body.classList.remove('driver-tab-active');  // Remove driver tab styles for other tabs
        }
	});
});




pickMeUpButton.addEventListener("click", () => {
    if (rideRequested === false) {
		
		 // Update UI
        statusText.style.display = "block";
        statusText.textContent = "Awaiting Driver Acceptance...";
        pickMeUpButton.textContent = "Cancel";
        rideRequested = true;
		
        // Send ride request to Lua
        $.post('https://qb-phone/RequestTaxi', JSON.stringify({}));
		

       
    } 
	else {
		
		// Reset UI
        statusText.style.display = "none";
        pickMeUpButton.textContent = "Pick Me Up";
        rideRequested = false;
		
		
        // Cancel ride request
        $.post('https://qb-phone/CancelTaxi', JSON.stringify({}));
		
        
    }
});