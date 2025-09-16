// Dummy Data for Individual Missionary
const missionaryData = {
    id: 1,
    name: "John Doe",
    startDate: "2023-01-15",
    status: "on-track",
    platforms: ["Facebook", "WhatsApp"],
    metrics: {
        totalDecisions: 245,
        teamAvgDecisions: 180,
        avgResponseTime: 12.5,
        teamAvgResponseTime: 18.2,
        retentionRate: 72,
        teamAvgRetention: 68,
        completionRate: 55,
        teamAvgCompletion: 50
    },
    monthlyPerformance: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
        decisions: [15, 18, 22, 25, 28, 30, 32, 35, 38, 42],
        responseTimes: [24.5, 21.3, 18.7, 16.2, 14.8, 13.5, 12.9, 12.3, 12.1, 12.5]
    },
    platformBreakdown: {
        facebook: { decisions: 165, conversionRate: 5.2, responseTime: 10.8 },
        whatsapp: { decisions: 80, conversionRate: 7.1, responseTime: 8.4 }
    },
    recentActivity: [
        {
            type: "new_disciple",
            name: "Mike Thompson",
            platform: "Facebook",
            timestamp: "2 hours ago"
        },
        {
            type: "follow_up",
            action: "Email #2 sent",
            recipient: "Sarah Johnson",
            timestamp: "5 hours ago"
        },
        {
            type: "resource_completed",
            resource: "Alpha Course Module 3",
            recipient: "Robert Davis",
            timestamp: "1 day ago"
        },
        {
            type: "new_disciple",
            name: "Sarah Johnson",
            platform: "WhatsApp",
            timestamp: "2 days ago"
        }
    ]
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    renderProfileHeader();
    renderCharts();
    renderActivityLog();
});

// Render Profile Header
function renderProfileHeader() {
    // Update breadcrumb
    document.querySelector('.breadcrumb span').textContent = `${missionaryData.name}'s Profile`;
    
    // Update bio details
    document.querySelector('.avatar').textContent = getInitials(missionaryData.name);
    document.querySelector('.bio-details h1').textContent = missionaryData.name;
}

// Render Charts
function renderCharts() {
    renderMonthlyDecisionsChart();
    renderResponseTimeChart();
    renderPlatformBreakdownChart();
}

// Render Monthly Decisions Chart
function renderMonthlyDecisionsChart() {
    const ctx = document.getElementById('monthlyDecisionsChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: missionaryData.monthlyPerformance.labels,
            datasets: [{
                label: 'Monthly Decisions',
                data: missionaryData.monthlyPerformance.decisions,
                borderColor: '#4361ee',
                backgroundColor: 'rgba(67, 97, 238, 0.1)',
                tension: 0.3,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Monthly Decisions Trend'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Number of Decisions'
                    }
                }
            }
        }
    });
}

// Render Response Time Chart
function renderResponseTimeChart() {
    const ctx = document.getElementById('responseTimeChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: missionaryData.monthlyPerformance.labels,
            datasets: [{
                label: 'Response Time (hours)',
                data: missionaryData.monthlyPerformance.responseTimes,
                borderColor: '#f72585',
                backgroundColor: 'rgba(247, 37, 133, 0.1)',
                tension: 0.3,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Response Time Improvement'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    reverse: true, // Lower times are better, so we reverse the scale
                    title: {
                        display: true,
                        text: 'Hours'
                    }
                }
            }
        }
    });
}

// Render Platform Breakdown Chart
function renderPlatformBreakdownChart() {
    const ctx = document.getElementById('platformBreakdownChart').getContext('2d');
    const platforms = Object.keys(missionaryData.platformBreakdown);
    const decisions = platforms.map(platform => missionaryData.platformBreakdown[platform].decisions);
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: platforms,
            datasets: [{
                data: decisions,
                backgroundColor: ['#4361ee', '#3a0ca3', '#7209b7', '#f72585', '#4cc9f0'],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Decisions by Platform'
                },
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Render Activity Log
function renderActivityLog() {
    const activityList = document.querySelector('.activity-list');
    
    activityList.innerHTML = missionaryData.recentActivity.map(activity => {
        let icon = '📝';
        let actionText = '';
        
        switch(activity.type) {
            case 'new_disciple':
                icon = '💬';
                actionText = `<strong>New disciple added</strong><p>${activity.name} - Through ${activity.platform}</p>`;
                break;
            case 'follow_up':
                icon = '📧';
                actionText = `<strong>Follow-up ${activity.action}</strong><p>To ${activity.recipient}</p>`;
                break;
            case 'resource_completed':
                icon = '✅';
                actionText = `<strong>Resource completed</strong><p>${activity.resource} by ${activity.recipient}</p>`;
                break;
        }
        
        return `
            <div class="activity-item">
                <div class="activity-icon">${icon}</div>
                <div class="activity-details">
                    ${actionText}
                    <span class="activity-time">${activity.timestamp}</span>
                </div>
            </div>
        `;
    }).join('');
}

// Helper function to get initials
function getInitials(name) {
    return name.split(' ').map(word => word[0]).join('').toUpperCase();
}