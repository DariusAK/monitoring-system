// Dummy Data for Platforms
const platformsData = {
    platforms: [
        {
            name: "Facebook",
            decisions: 450,
            conversionRate: 4.5,
            costPerDecision: 4.50,
            responseTime: 10.2,
            primaryMissionary: "John Doe"
        },
        {
            name: "WhatsApp",
            decisions: 380,
            conversionRate: 6.8,
            costPerDecision: 2.10,
            responseTime: 4.5,
            primaryMissionary: "Jane Smith"
        },
        {
            name: "Instagram",
            decisions: 210,
            conversionRate: 3.1,
            costPerDecision: 6.75,
            responseTime: 18.7,
            primaryMissionary: "Robert A."
        },
        {
            name: "YouTube",
            decisions: 85,
            conversionRate: 1.5,
            costPerDecision: 8.20,
            responseTime: 36.1,
            primaryMissionary: "Sarah M."
        },
        {
            name: "Email",
            decisions: 120,
            conversionRate: 8.2,
            costPerDecision: 0.50,
            responseTime: 2.1,
            primaryMissionary: "Jane Smith"
        }
    ],
    trends: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        facebook: [65, 72, 78, 85, 90, 95],
        whatsapp: [45, 55, 65, 75, 85, 95],
        instagram: [30, 40, 50, 60, 70, 80],
        youtube: [15, 25, 35, 45, 55, 65],
        email: [20, 30, 40, 50, 60, 70]
    }
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    renderPlatformsTable();
    renderPlatformCharts();
});

// Render Platforms Table
function renderPlatformsTable() {
    const tableBody = document.getElementById('platformsTableBody');
    
    tableBody.innerHTML = platformsData.platforms.map(platform => {
        const conversionStatus = platform.conversionRate >= 5 ? 'good' : (platform.conversionRate >= 3 ? 'average' : 'poor');
        const costStatus = platform.costPerDecision <= 3 ? 'good' : (platform.costPerDecision <= 6 ? 'average' : 'poor');
        
        return `
            <tr>
                <td><strong>${platform.name}</strong></td>
                <td>${platform.decisions}</td>
                <td class="metric-${conversionStatus}">${platform.conversionRate}%</td>
                <td class="metric-${costStatus}">$${platform.costPerDecision.toFixed(2)}</td>
                <td>${platform.responseTime} hrs</td>
                <td>${platform.primaryMissionary}</td>
                <td>
                    <button class="view-btn" onclick="viewPlatformDetails('${platform.name.toLowerCase()}')">
                        View Details
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// Render Platform Charts
function renderPlatformCharts() {
    renderConversionRateChart();
    renderCostEfficiencyChart();
    renderPlatformTrendsChart();
}

// Render Conversion Rate Chart
function renderConversionRateChart() {
    const ctx = document.getElementById('conversionRateChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: platformsData.platforms.map(p => p.name),
            datasets: [{
                label: 'Conversion Rate (%)',
                data: platformsData.platforms.map(p => p.conversionRate),
                backgroundColor: '#28a745'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: 'Conversion Rate by Platform (%)' }
            },
            scales: {
                y: { beginAtZero: true, max: 10 }
            }
        }
    });
}

// Render Cost Efficiency Chart
function renderCostEfficiencyChart() {
    const ctx = document.getElementById('costEfficiencyChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: platformsData.platforms.map(p => p.name),
            datasets: [{
                label: 'Cost per Decision ($)',
                data: platformsData.platforms.map(p => p.costPerDecision),
                backgroundColor: '#dc3545'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: 'Cost Efficiency by Platform' }
            },
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

// Render Platform Trends Chart
function renderPlatformTrendsChart() {
    const ctx = document.getElementById('platformTrendsChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: platformsData.trends.labels,
            datasets: [
                {
                    label: 'Facebook',
                    data: platformsData.trends.facebook,
                    borderColor: '#4361ee',
                    tension: 0.3
                },
                {
                    label: 'WhatsApp',
                    data: platformsData.trends.whatsapp,
                    borderColor: '#25d366',
                    tension: 0.3
                },
                {
                    label: 'Instagram',
                    data: platformsData.trends.instagram,
                    borderColor: '#e1306c',
                    tension: 0.3
                },
                {
                    label: 'YouTube',
                    data: platformsData.trends.youtube,
                    borderColor: '#ff0000',
                    tension: 0.3
                },
                {
                    label: 'Email',
                    data: platformsData.trends.email,
                    borderColor: '#6c757d',
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: 'Platform Growth Trends (Cumulative Decisions)' }
            },
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

// View Platform Details
function viewPlatformDetails(platformName) {
    window.location.href = `platform-details.html?platform=${platformName}`;
}