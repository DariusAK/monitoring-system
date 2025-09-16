// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Set default dates
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    
    document.getElementById('startDate').valueAsDate = firstDay;
    document.getElementById('endDate').valueAsDate = lastDay;
});

// Generate Report
function generateReport() {
    const reportType = document.getElementById('reportType').value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    const format = document.getElementById('reportFormat').value;
    
    const selectedSections = Array.from(document.querySelectorAll('input[name="sections"]:checked'))
        .map(checkbox => checkbox.value);
    
    console.log('Generating report:', {
        reportType,
        startDate,
        endDate,
        format,
        sections: selectedSections
    });
    
    // Simulate report generation
    alert(`Report generation started! This would create a ${format.toUpperCase()} report for ${startDate} to ${endDate}`);
}

// Generate Quick Report
function generateQuickReport(type) {
    const today = new Date();
    let startDate, endDate, reportType;
    
    switch(type) {
        case 'monthly':
            startDate = new Date(today.getFullYear(), today.getMonth(), 1);
            endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0);
            reportType = 'Monthly Snapshot';
            break;
        case 'donor':
            startDate = new Date(today.getFullYear(), 0, 1); // Start of year
            endDate = today;
            reportType = 'Donor Report';
            break;
        case 'missionary':
            startDate = new Date(today.getFullYear(), today.getMonth() - 3, 1); // Last 3 months
            endDate = today;
            reportType = 'Missionary Performance';
            break;
    }
    
    alert(`Generating ${reportType} for ${startDate.toLocaleDateString()} to ${endDate.toLocaleDateString()}`);
}