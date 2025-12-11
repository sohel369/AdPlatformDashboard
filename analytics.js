/**
 * Analytics JavaScript - Real Charts with Chart.js
 * Features: Line chart, bar chart, donut chart, CSV download
 */

// Analytics data
const analyticsData = {
    ctrOverTime: [2.1, 2.5, 3.0, 3.2, 3.1, 3.4],
    impressionsOverTime: [110000, 150000, 180000, 210000, 190000, 220000],
    budgetUsed: 85,
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6']
};

/**
 * Create CTR Line Chart
 */
function createCTRChart() {
    const ctx = document.getElementById('ctr-chart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: analyticsData.labels,
            datasets: [{
                label: 'Click-Through Rate (%)',
                data: analyticsData.ctrOverTime,
                borderColor: '#0066FF',
                backgroundColor: 'rgba(0, 102, 255, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { callback: (value) => value + '%' }
                }
            }
        }
    });
}

/**
 * Create Impressions Bar Chart
 */
function createImpressionsChart() {
    const ctx = document.getElementById('impressions-chart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: analyticsData.labels,
            datasets: [{
                label: 'Impressions',
                data: analyticsData.impressionsOverTime,
                backgroundColor: '#6C63FF',
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { callback: (value) => (value / 1000) + 'K' }
                }
            }
        }
    });
}

/**
 * Create Budget Donut Chart
 */
function createBudgetChart() {
    const ctx = document.getElementById('budget-chart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Used', 'Remaining'],
            datasets: [{
                data: [analyticsData.budgetUsed, 100 - analyticsData.budgetUsed],
                backgroundColor: ['#0066FF', '#E1E8ED'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            cutout: '70%',
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });
}

/**
 * Download CSV
 */
function downloadCSV() {
    const csvData = [
        ['Week', 'CTR (%)', 'Impressions'],
        ...analyticsData.labels.map((label, i) => [
            label,
            analyticsData.ctrOverTime[i],
            analyticsData.impressionsOverTime[i]
        ])
    ];

    const csvContent = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analytics_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

/**
 * Initialize analytics page
 */
function initAnalytics() {
    console.log('Initializing analytics...');
    createCTRChart();
    createImpressionsChart();
    createBudgetChart();
    document.getElementById('download-csv-btn').addEventListener('click', downloadCSV);
    console.log('Analytics ready!');
}

document.addEventListener('DOMContentLoaded', initAnalytics);
