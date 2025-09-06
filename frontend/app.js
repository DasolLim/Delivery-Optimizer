let map, directionsService, directionsRenderer;
let travelMode = "DRIVING"; // Can be string instead of google.maps.TravelMode until map loads
let stops = []; // <--- This MUST be before any function uses it

// Called automatically when Maps API loads
function initMap() {
    map = new google.maps.Map(document.getElementById("map"), {
        zoom: 12,
        center: { lat: 43.6532, lng: -79.3832 }
    });

    directionsService = new google.maps.DirectionsService();
    directionsRenderer = new google.maps.DirectionsRenderer({ map });

    // Load SQL delivery points and plot route
    loadBackendRoute();

    // Mode change buttons
    document.querySelectorAll(".mode").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".mode").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            travelMode = google.maps.TravelMode[btn.dataset.mode];
            calculateAndDisplayRoute();
        });
    });

    // Add stop button
    document.getElementById("add-stop").addEventListener("click", () => {
        addStopInput("");
    });
}

// Fetch route from backend and update UI
async function loadBackendRoute() {
    try {
        const res = await fetch("http://127.0.0.1:5000/routes");
        const data = await res.json();

        stops = data.route;

        // Fill stops panel
        document.querySelector(".location-input").value = stops[0].address;
        for (let i = 1; i < stops.length; i++) {
            addStopInput(stops[i].address);
        }

        // Place markers
        const path = data.route.map(stop => {
            new google.maps.Marker({
                position: { lat: stop.lat, lng: stop.lon },
                map,
                title: stop.address
            });
            return { lat: stop.lat, lng: stop.lon };
        });

        // Draw polyline for route shape
        new google.maps.Polyline({
            path,
            geodesic: true,
            strokeColor: "#FF0000",
            strokeOpacity: 1.0,
            strokeWeight: 3,
            map
        });

        // Calculate driving directions + time/distance
        calculateAndDisplayRoute();
    } catch (err) {
        console.error("Error loading backend route:", err);
    }
}

// Adds an input field for a stop
function addStopInput(value) {
    const stopDiv = document.createElement("div");
    stopDiv.classList.add("stop");
    stopDiv.innerHTML = `
        <input type="text" placeholder="Enter destination" class="location-input" value="${value}">
        <span class="remove-stop" title="Remove Stop">✖</span>
    `;
    document.getElementById("stops-list").appendChild(stopDiv);

    // Remove stop handler
    stopDiv.querySelector(".remove-stop").addEventListener("click", () => {
        stopDiv.remove();
        calculateAndDisplayRoute();
    });

    initAutocompleteForInputs();
}

// Enable autocomplete for all inputs
function initAutocompleteForInputs() {
    document.querySelectorAll(".location-input").forEach(input => {
        const autocomplete = new google.maps.places.Autocomplete(input);
        autocomplete.addListener("place_changed", () => {
            const place = autocomplete.getPlace();
            if (place.geometry) {
                calculateAndDisplayRoute();
            }
        });
    });
}

// Calculates and displays route from inputs
function calculateAndDisplayRoute() {
    const inputs = document.querySelectorAll(".location-input");
    if (inputs.length < 2) return;

    const waypoints = [];
    for (let i = 1; i < inputs.length - 1; i++) {
        if (inputs[i].value.trim() !== "") {
            waypoints.push({
                location: inputs[i].value,
                stopover: true
            });
        }
    }

    directionsService.route(
        {
            origin: inputs[0].value,
            destination: inputs[inputs.length - 1].value,
            waypoints: waypoints,
            travelMode: travelMode
        },
        (response, status) => {
            if (status === "OK") {
                directionsRenderer.setDirections(response);

                let totalDistance = 0;
                let totalTime = 0;
                const route = response.routes[0];

                route.legs.forEach(leg => {
                    totalDistance += leg.distance.value;
                    totalTime += leg.duration.value;
                });

                document.getElementById("total-distance").innerText = (totalDistance / 1000).toFixed(2) + " km";
                document.getElementById("total-time").innerText = Math.round(totalTime / 60) + " mins";
            } else {
                console.error("Directions request failed:", status);
            }
        }
    );
}

// Expose to global for Maps API
window.initMap = initMap;
