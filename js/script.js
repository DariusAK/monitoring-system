// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    renderKPICards();
    renderGoalPanels();
    renderCharts();
});

// Dummy Data
const dashboardData = {
    kpis: {
        totalDecisions: 245,
        decisionsTarget: 250,
        monthlyIncome: 7200000,
        incomeTarget: 8000000,
        costPerDecision: 5.50,
        costTarget: 5.00
    },
    goals: [
        {
            id: 1,
            name: "Effective Online Discipleship Structures",
            status: "on-track",
            metrics: [
                { name: "Decisions", value: 245, target: 250 },
                { name: "Response Time", value: "12.5 hrs", target: "<24 hrs" },
                { name: "Completion Rate", value: "55%", target: "50%" }
            ]
        },
        {
            id: 2,
            name: "Engaging Online Campaigns",
            status: "needs-attention",
            metrics: [
                { name: "Reach", value: "18k", target: "25k" },
                { name: "Cost/Click", value: "$0.55", target: "$0.50" }
            ]
        }
    ],
    charts: {
        decisions: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            data: [180, 195, 210, 225, 240, 245],
            target: 250
        },
        platforms: {
            labels: ['Facebook', 'WhatsApp', 'Instagram', 'YouTube', 'Email'],
            data: [450, 380, 210, 85, 120]
        }
    }
};

// Render KPI Cards
function renderKPICards() {
    const kpiContainer = document.querySelector('.kpi-cards');
    const { totalDecisions, decisionsTarget, monthlyIncome, incomeTarget, costPerDecision, costTarget } = dashboardData.kpis;
    
    const decisionsProgress = (totalDecisions / decisionsTarget) * 100;
    const incomeProgress = (monthlyIncome / incomeTarget) * 100;
    const costStatus = costPerDecision <= costTarget ? 'on-track' : 'over-budget';

    kpiContainer.innerHTML = `
        <div class="kpi-card">
            <h3>Total Decisions for Christ</h3>
            <div class="kpi-value">${totalDecisions}</div>
            <div class="kpi-target">
                <div>Target: ${decisionsTarget}</div>
                <progress value="${totalDecisions}" max="${decisionsTarget}"></progress>
                ${decisionsProgress.toFixed(0)}%
            </div>
        </div>
        <div class="kpi-card">
            <h3>Monthly Recurring Income</h3>
            <div class="kpi-value">UGX ${(monthlyIncome / 1000000).toFixed(1)}M</div>
            <div class="kpi-target">
                <div>Target: UGX ${(incomeTarget / 1000000).toFixed(1)}M</div>
                <progress value="${monthlyIncome}" max="${incomeTarget}"></progress>
                ${incomeProgress.toFixed(0)}%
            </div>
        </div>
        <div class="kpi-card">
            <h3>Avg. Cost per Decision</h3>
            <div class="kpi-value ${costStatus}">$${costPerDecision.toFixed(2)}</div>
            <div class="kpi-target">Target: $${costTarget.toFixed(2)}</div>
        </div>
    `;
}

// Render Goal Panels
function renderGoalPanels() {
    const goalsContainer = document.querySelector('.goals-container');
    
    goalsContainer.innerHTML = dashboardData.goals.map(goal => {
        const statusClass = `status-${goal.status.replace(' ', '-')}`;
        const statusText = goal.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
        
        return `
            <div class="goal-panel">
                <div class="status-badge ${statusClass}">${statusText}</div>
                <h3>Goal ${goal.id}: ${goal.name}</h3>
                ${goal.metrics.map(metric => `
                    <div class="goal-metric">
                        <strong>${metric.name}:</strong> ${metric.value} 
                        <span class="metric-target">(Target: ${metric.target})</span>
                    </div>
                `).join('')}
                <button class="view-details-btn">View Details</button>
            </div>
        `;
    }).join('');
}

// Render Charts
function renderCharts() {
    // Decisions Trend Chart
    const decisionsCtx = document.getElementById('decisionsChart').getContext('2d');
    new Chart(decisionsCtx, {
        type: 'line',
        data: {
            labels: dashboardData.charts.decisions.labels,
            datasets: [{
                label: 'Actual Decisions',
                data: dashboardData.charts.decisions.data,
                borderColor: '#4361ee',
                tension: 0.1,
                fill: false
            }, {
                label: 'Target',
                data: Array(dashboardData.charts.decisions.labels.length).fill(dashboardData.charts.decisions.target),
                borderColor: '#6c757d',
                borderDash: [5, 5],
                tension: 0.1,
                fill: false
            }]
        },
        options: { responsive: true, plugins: { title: { display: true, text: 'Decisions Trend' } } }
    });

    // Platforms Chart
    const platformsCtx = document.getElementById('platformsChart').getContext('2d');
    new Chart(platformsCtx, {
        type: 'bar',
        data: {
            labels: dashboardData.charts.platforms.labels,
            datasets: [{
                label: 'Decisions by Platform',
                data: dashboardData.charts.platforms.data,
                backgroundColor: ['#4361ee', '#3a0ca3', '#7209b7', '#f72585', '#4cc9f0']
            }]
        },
        options: { responsive: true, plugins: { title: { display: true, text: 'Decisions by Platform' } } }
    });
}