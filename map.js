
const map = L.map('jeepMap').setView([13.9416, 121.1609], 13); // Lipa City coords


L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);


let jeepMarkers = {};


function updateJeepMarkers(jeeps) {
    jeeps.forEach(jeep => {
        const lat = jeep.lat || 13.9416 + Math.random() * 0.01; // Random for demo
        const lng = jeep.lng || 121.1609 + Math.random() * 0.01;

        if (jeepMarkers[jeep.id]) {
            // Move existing marker
            jeepMarkers[jeep.id].setLatLng([lat, lng]);
        } else {
            // Create new marker
            const marker = L.marker([lat, lng], {
                title: jeep.number
            }).addTo(map)
              .bindPopup(`<b>${jeep.number}</b><br>${jeep.route}<br>Status: ${jeep.status.toUpperCase()}`);
            jeepMarkers[jeep.id] = marker;
        }
    });
}


setInterval(() => {
    updateJeepMarkers(jeeps); // 'jeeps' comes from your main JS
}, 5000);