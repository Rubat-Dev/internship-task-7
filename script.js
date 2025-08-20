// DOM Elements
const sidebar = document.getElementById('sidebar');
const mainContent = document.getElementById('main-content');
const sidebarToggle = document.getElementById('sidebar-toggle');
const themeToggleInput = document.getElementById('theme-toggle-input');
const userSearch = document.getElementById('user-search');
const userTable = document.getElementById('user-table');    
const tableRows = userTable.querySelectorAll('tbody tr');
// Sidebar Toggle
sidebarToggle.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    mainContent.classList.toggle('expanded');
});

// Theme Toggle
themeToggleInput.addEventListener('change', () => {
    document.body.classList.toggle('light-mode');
});

// User Search Functionality
userSearch.addEventListener('input', () => {
    const searchText = userSearch.value.toLowerCase();
    tableRows.forEach(row => {
        const userName = row.cells[0].textContent.toLowerCase();
        if(userName.includes(searchText)){
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
});

// Revenue Chart
const revenueCtx = document.getElementById('revenueChart').getContext('2d');
        const revenueChart = new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Revenue',
                    data: [12500, 19000, 18000, 22000, 19500, 24000, 26000, 31500, 29500, 33200, 38000, 42500],
                    backgroundColor: 'rgba(67, 97, 238, 0.1)',
                    borderColor: '#4361ee',
                    borderWidth: 3,
                    tension: 0.3,
                    fill: true,
                    pointBackgroundColor: '#fff',
                    pointBorderWidth: 3,
                    pointRadius: 5,
                    pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)'
                        },
                        ticks: {
                            callback: function(value) {
                                return '$' + value;
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
        
 // Traffic Chart
 const trafficCtx = document.getElementById('trafficChart').getContext('2d');
 const trafficChart = new Chart(trafficCtx, {
     type: 'doughnut',
     data: {
         labels: ['Direct', 'Social', 'Referral', 'Organic'],
         datasets: [{
             data: [35, 25, 20, 20],
             backgroundColor: [
                 '#4361ee',
                 '#4cc9f0',
                 '#ffb100',
                 '#ff5c5c'
             ],
             borderWidth: 0,
             hoverOffset: 10
         }]
     },
     options: {
         responsive: true,
         cutout: '70%',
         plugins: {
             legend: {
                 position: 'bottom'
             }
         }
     }
 });