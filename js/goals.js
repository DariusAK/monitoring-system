// Dummy Data for Strategic Goals
const goalsData = {
    goals: [
        {
            id: 1,
            name: "Effective Online Discipleship Structures",
            target: 250,
            current: 245,
            progress: 98,
            status: "on-track",
            metrics: [
                { name: "Monthly decisions", value: 245, target: 250 },
                { name: "Response time", value: "12.5 hrs", target: "<24 hrs" },
                { name: "Completion rate", value: "55%", target: "50%" }
            ]
        },
        {
            id: 2,
            name: "Engaging Online Campaigns",
            target: 25000,
            current: 18000,
            progress: 72,
            status: "needs-attention",
            metrics: [
                { name: "Monthly reach", value: "18k", target: "25k" },
                { name: "Cost per click", value: "$0.55", target: "$0.50" },
                { name: "Cost per decision", value: "$5.50", target: "$5.00" }
            ]
        },
        {
            id: 3,
            name: "Active Digital Missionaries",
            target: 60,
            current: 65,
            progress: 108,
            status: "on-track",
            metrics: [
                { name: "Retention rate", value: "65%", target: "60%" },
                { name: "Training completion", value: "75%", target: "70%" },
                { name: "Missionary ratio", value: "1:12", target: "1:10" }
            ]
        },
        {
            id: 4,
            name: "Effective Fundraising",
            target: 8000000,
            current: 7200000,
            progress: 90,
            status: "off-track",
            metrics: [
                { name: "Monthly income", value: "UGX 7.2M", target: "UGX 8M" },
                { name: "Fundraising efficiency", value: "9:1", target: "10:1" },
                { name: "Donor retention", value: "65%", target: "70%" }
            ]
        }
    ],
    timeline: {
        labels: ['Q1', 'Q2', 'Q3', 'Q4'],
        goal1: [55, 70, 85, 98],
        goal2: [40, 55, 65, 72],
        goal3: [85, 92, 100, 108],
        goal4: [65, 75, 82, 90]
    }
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    renderGoals();
    renderGoalsProgressChart();
    renderTimelineChart();
});

// Render Goals
function renderGoals() {
    const container = document.getElementById('goalsContainer');
    
    container.innerHTML = goalsData.goals.map(goal => {
        const statusClass = `status-${goal.status.replace(' ', '-')}`;
        const statusText = goal.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
        
        return `
            <div class="goal-panel">
                <div class="goal-header">
                    <h3>Goal ${goal.id}: ${goal.name}</h3>
                    <span class="status-badge ${statusClass}">${statusText}</span>
                </div>
                <div class="progress-container">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${goal.progress}%"></div>
                    </div>
                    <div class="progress-text">${goal.progress}% Complete</div>
                </div>
                <div class="goal-metrics">
                    ${goal.metrics.map(metric => `
                        <div class="goal-metric">
                            <span class="metric-name">${metric.name}:</span>
                            <span class="metric-value">${metric.value}</span>
                            <span class="metric-target">(Target: ${metric.target})</span>
                        </div>
                    `).join('')}
                </div>
                <button class="view-details-btn">View Detailed Report</button>
            </div>
        `;
    }).join('');
}

// Render Goals Progress Chart
function renderGoalsProgressChart() {
    const ctx = document.getElementById('goalsProgressChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: goalsData.goals.map(g => `Goal ${g.id}`),
            datasets: [{
                label: 'Progress (%)',
                data: goalsData.goals.map(g => g.progress),
                backgroundColor: goalsData.goals.map(g => 
                    g.status === 'on-track' ? '#28a745' : 
                    g.status === 'needs-attention' ? '#ffc107' : '#dc3545'
                )
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: 'Progress Towards Strategic Goals' }
            },
            scales: {
                y: { beginAtZero: true, max: 120 }
            }
        }
    });
}

// Render Timeline Chart
function renderTimelineChart() {
    const ctx = document.getElementById('timelineChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: goalsData.timeline.labels,
            datasets: [
                {
                    label: 'Goal 1: Discipleship',
                    data: goalsData.timeline.goal1,
                    borderColor: '#4361ee',
                    tension: 0.3
                },
                {
                    label: 'Goal 2: Campaigns',
                    data: goalsData.timeline.goal2,
                    borderColor: '#f72585',
                    tension: 0.3
                },
                {
                    label: 'Goal 3: Missionaries',
                    data: goalsData.timeline.goal3,
                    borderColor: '#4cc9f0',
                    tension: 0.3
                },
                {
                    label: 'Goal 4: Fundraising',
                    data: goalsData.timeline.goal4,
                    borderColor: '#7209b7',
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: 'Quarterly Progress Timeline' }
            },
            scales: {
                y: { beginAtZero: true, max: 120 }
            }
        }
    });
}