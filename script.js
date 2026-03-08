let jeeps = [];
let selectedJeepIndex = null;
let currentFilter = 'all';

// Clock
setInterval(() => {
  const clock = document.getElementById('clock');
  const now = new Date();
  clock.textContent = now.toLocaleTimeString();
}, 1000);

function getSeatStatus(passengers){
  const capacity = 18;
  const seatsLeft = capacity - passengers;

  if(seatsLeft <= 3){
    return {text:"ALMOST FULL", class:"seat-red"};
  }
  else if(seatsLeft <= 8){
    return {text:"FILLING UP", class:"seat-yellow"};
  }
  else{
    return {text:"AVAILABLE", class:"seat-green"};
  }
}

function getSeatStatus(passengers){
  const capacity = 18;
  const seatsLeft = capacity - passengers;

  if(seatsLeft <= 0){
    return {text:"FULL", class:"seat-red"};
  }
  else if(seatsLeft <= 3){
    return {text:"ALMOST FULL", class:"seat-red"};
  }
  else if(seatsLeft <= 8){
    return {text:"FILLING UP", class:"seat-yellow"};
  }
  else{
    return {text:"AVAILABLE", class:"seat-green"};
  }
}

function renderJeeps() {
  const grid = document.getElementById('jeepGrid');
  grid.innerHTML = '';

  const search = document.getElementById('searchBox').value.toLowerCase();
  const filtered = jeeps.filter(j =>
    (currentFilter === 'all' || j.status === currentFilter) &&
    (j.number.toLowerCase().includes(search) || j.route.toLowerCase().includes(search))
  );

  filtered.forEach((jeep, index) => {

    const seatInfo = getSeatStatus(jeep.passengers);

    const card = document.createElement('div');
    card.className = `jeep-card status-${jeep.status}`;

    card.innerHTML = `
      <div class="jeep-number">${jeep.number}</div>

      <div class="jeep-info">
        <strong>Route:</strong> ${jeep.route}<br>
        <strong>Driver:</strong> ${jeep.driver}<br>
        <strong>Passengers:</strong> ${jeep.passengers} / 18<br>
        <strong>Seats Left:</strong> ${18 - jeep.passengers}<br>
        <strong>ETA:</strong> ${jeep.eta} min<br>
        ${jeep.isPriority ? '🚨 Priority ' : ''}
        ${jeep.isAirconditioned ? '❄️ Aircon ' : ''}
        ${jeep.isExpress ? '⚡ Express' : ''}
      </div>

      <div class="seat-indicator ${seatInfo.class}">
        ${seatInfo.text}
      </div>

      <div class="jeep-status">${jeep.status.toUpperCase()}</div>

      <button onclick="openModal(${index})" class="update-btn">
        Update
      </button>
    `;

    grid.appendChild(card);
  });

function addJeep() {
  const number = document.getElementById('jeepNumber').value.trim();
  const route = document.getElementById('route').value.trim();
  const driver = document.getElementById('driverName').value.trim();
  const status = document.getElementById('status').value;
  const passengers = parseInt(document.getElementById('passengers').value) || 0;
  const eta = parseInt(document.getElementById('eta').value) || 0;

  if (!number || !route || !driver) {
    notify('⚠️ Please fill in all required fields.');
    return;
  }

  jeeps.push({
    number, route, driver, status, passengers, eta,
    isPriority: document.getElementById('isPriority').checked,
    isAirconditioned: document.getElementById('isAirconditioned').checked,
    isExpress: document.getElementById('isExpress').checked
  });

  renderJeeps();
  notify(`✅ Jeep ${number} added.`);
}

function notify(msg) {
  const n = document.getElementById('notification');
  n.textContent = msg;
  n.style.display = 'block';
  setTimeout(() => n.style.display = 'none', 2500);
}

function filterJeeps(status) {
  currentFilter = status;
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  renderJeeps();
}

function searchJeeps() { renderJeeps(); }

function openModal(index) {
  selectedJeepIndex = index;
  document.getElementById('updateModal').style.display = 'flex';
}

function closeModal() {
  selectedJeepIndex = null;
  document.getElementById('updateModal').style.display = 'none';
}

function confirmUpdate() {
  const newStatus = document.getElementById('updateStatus').value;
  const newPassengers = parseInt(document.getElementById('updatePassengers').value) || 0;

  jeeps[selectedJeepIndex].status = newStatus;
  jeeps[selectedJeepIndex].passengers = newPassengers;

  closeModal();
  renderJeeps();
  notify(`🚌 Jeep ${jeeps[selectedJeepIndex].number} updated.`);
}

function clearAll() {
  if (confirm('Are you sure you want to clear all jeeps?')) {
    jeeps = [];
    renderJeeps();
  }
}

function autoUpdateStatuses() {
  jeeps.forEach(j => {
    if (j.status === 'arriving') j.status = 'boarding';
    else if (j.status === 'boarding') j.status = 'departed';
  });
  renderJeeps();
  notify('🔄 Auto-updated jeep statuses.');
}

function exportData() {
  const csv = jeeps.map(j => `${j.number},${j.route},${j.driver},${j.status},${j.passengers}`).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'jeepney_data.csv';
  a.click();
  notify('📁 Data exported successfully.');
}

function updateStats() {
  document.getElementById('totalJeeps').textContent = jeeps.length;
  document.getElementById('arrivingCount').textContent = jeeps.filter(j => j.status === 'arriving').length;
  document.getElementById('boardingCount').textContent = jeeps.filter(j => j.status === 'boarding').length;
  document.getElementById('departedCount').textContent = jeeps.filter(j => j.status === 'departed').length;
  document.getElementById('totalPassengers').textContent = jeeps.reduce((a, b) => a + b.passengers, 0);
}

function addSampleData() {
  jeeps = [
    { number: 'BTR-001', route: 'Lipa - Tanauan', driver: 'Juan Dela Cruz', status: 'arriving', passengers: 12, eta: 5 },
    { number: 'BTR-002', route: 'Lipa - Malvar', driver: 'Pedro Santos', status: 'boarding', passengers: 18, eta: 3 },
    { number: 'BTR-003', route: 'Lipa - Balete', driver: 'Maria Reyes', status: 'departed', passengers: 16, eta: 0 }
  ];
  renderJeeps();
}

window.onload = addSampleData;