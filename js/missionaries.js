// Dummy Data for Missionaries
const missionariesData = {
    summary: {
        totalMissionaries: 24,
        avgRetentionRate: 68,
        totalDecisions: 1245
    },
    missionaries: [
        {
            id: 1,
            name: "John Doe",
            platforms: ["Facebook", "WhatsApp"],
            decisions: 45,
            responseTime: 12.5,
            completionRate: 55,
            retention: 72,
            status: "on-track"
        },
        {
            id: 2,
            name: "Jane Smith",
            platforms: ["Instagram", "Email"],
            decisions: 38,
            responseTime: 8.2,
            completionRate: 62,
            retention: 68,
            status: "on-track"
        },
        {
            id: 3,
            name: "Robert A.",
            platforms: ["YouTube"],
            decisions: 12,
            responseTime: 30.1,
            completionRate: 35,
            retention: 45,
            status: "needs-support"
        },
        {
            id: 4,
            name: "Sarah M.",
            platforms: ["Facebook", "Instagram"],
            decisions: 28,
            responseTime: 15.5,
            completionRate: 55,
            retention: 60,
            status: "on-track"
        }
    ],
    platformStats: {
        facebook: { decisions: 450, conversionRate: 4.5 },
        whatsapp: { decisions: 380, conversionRate: 6.8 },
        instagram: { decisions: 210, conversionRate: 3.1 },
        youtube: { decisions: 85, conversionRate: 1.5 },
        email: { decisions: 120, conversionRate: 8.2 }
    }
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    renderSummaryCards();
    renderMissionariesTable();
    renderPlatformCharts();
    setupEventListeners();
});

// Render Summary Cards
function renderSummaryCards() {
    document.querySelector('[data-summary="total"]').textContent = missionariesData.summary.totalMissionaries;
    document.querySelector('[data-summary="retention"]').textContent = missionariesData.summary.avgRetentionRate + '%';
    document.querySelector('[data-summary="decisions"]').textContent = missionariesData.summary.totalDecisions.toLocaleString();
}

// Render Missionaries Table
function renderMissionariesTable() {
    const tableBody = document.getElementById('missionariesTableBody');
    
    tableBody.innerHTML = missionariesData.missionaries.map(missionary => {
        const statusClass = `status-${missionary.status}`;
        const statusText = missionary.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
        
        return `
            <tr>
                <td>
                    <span class="status-indicator ${statusClass}"></span>
                    ${missionary.name}
                </td>
                <td>
                    ${missionary.platforms.map(platform => `
                        <span class="platform-tag">${platform}</span>
                    `).join('')}
                </td>
                <td>${missionary.decisions}</td>
                <td>${missionary.responseTime} hrs</td>
                <td>${missionary.completionRate}%</td>
                <td>${missionary.retention}%</td>
                <td>
                    <button class="view-btn" data-id="${missionary.id}">View Profile</button>
                </td>
            </tr>
        `;
    }).join('');
}

// Render Platform Charts
function renderPlatformCharts() {
    // Decisions by Platform Chart
    const platformCtx = document.getElementById('decisionsByPlatformChart').getContext('2d');
    new Chart(platformCtx, {
        type: 'bar',
        data: {
            labels: Object.keys(missionariesData.platformStats),
            datasets: [{
                label: 'Decisions by Platform',
                data: Object.values(missionariesData.platformStats).map(stat => stat.decisions),
                backgroundColor: ['#4361ee', '#3a0ca3', '#7209b7', '#f72585', '#4cc9f0']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: 'Total Decisions by Platform' }
            }
        }
    });

    // Conversion Rate Chart
    const conversionCtx = document.getElementById('conversionRateChart').getContext('2d');
    new Chart(conversionCtx, {
        type: 'bar',
        data: {
            labels: Object.keys(missionariesData.platformStats),
            datasets: [{
                label: 'Conversion Rate (%)',
                data: Object.values(missionariesData.platformStats).map(stat => stat.conversionRate),
                backgroundColor: '#28a745'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: 'Conversion Rate by Platform (%)' }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 10
                }
            }
        }
    });
}

// Setup Event Listeners
function setupEventListeners() {
    // Add event listeners for filters and search
    document.getElementById('platformFilter').addEventListener('change', filterMissionaries);
    document.getElementById('searchInput').addEventListener('input', filterMissionaries);
    
    // Add click handlers for view buttons
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const missionaryId = this.getAttribute('data-id');
            viewMissionaryProfile(missionaryId);
        });
    });
}

// Filter Missionaries
function filterMissionaries() {
    const platformFilter = document.getElementById('platformFilter').value;
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    const filtered = missionariesData.missionaries.filter(missionary => {
        const platformMatch = !platformFilter || missionary.platforms.some(p => p.toLowerCase() === platformFilter);
        const searchMatch = !searchTerm || missionary.name.toLowerCase().includes(searchTerm);
        return platformMatch && searchMatch;
    });
    
    renderFilteredMissionaries(filtered);
}

// Render Filtered Missionaries
function renderFilteredMissionaries(missionaries) {
    const tableBody = document.getElementById('missionariesTableBody');
    
    tableBody.innerHTML = missionaries.map(missionary => {
        const statusClass = `status-${missionary.status}`;
        const statusText = missionary.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
        
        return `
            <tr>
                <td>
                    <span class="status-indicator ${statusClass}"></span>
                    ${missionary.name}
                </td>
                <td>
                    ${missionary.platforms.map(platform => `
                        <span class="platform-tag">${platform}</span>
                    `).join('')}
                </td>
                <td>${missionary.decisions}</td>
                <td>${missionary.responseTime} hrs</td>
                <td>${missionary.completionRate}%</td>
                <td>${missionary.retention}%</td>
                <td>
                    <button class="view-btn" data-id="${missionary.id}">View Profile</button>
                </td>
            </tr>
        `;
    }).join('');
}

// View Missionary Profile
function viewMissionaryProfile(missionaryId) {
    // Redirect to the profile page with the missionary ID
    window.location.href = `missionary-profile.html?id=${missionaryId}`;
}