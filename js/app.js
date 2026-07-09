// Main application file
console.log('App initialized');

// Core data structure for hostel management
const hostelData = {
  tenants: [],
  payments: [],
  expenses: [],
  rooms: []
};

// Load data from localStorage on app start
function loadData() {
  const saved = localStorage.getItem('hostelData');
  if (saved) {
    Object.assign(hostelData, JSON.parse(saved));
  }
}

// Save data to localStorage
function saveData() {
  localStorage.setItem('hostelData', JSON.stringify(hostelData));
  try {
    // touch a timestamp key so other pages/tabs can detect updates
    localStorage.setItem('hostelDataUpdated', String(Date.now()));
  } catch (e) {
    // ignore storage errors (e.g., storage full)
  }
}

// Initialize app
function initApp() {
  loadData();
  console.log('App initialized with data:', hostelData);
}

// Call init on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
