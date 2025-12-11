/**
 * Dashboard JavaScript - Real Functional Implementation
 * Loads stats from fake API, renders dynamic content
 */

// Fake API Data Store
const dashboardData = {
  stats: {
    totalSpend: 4920,
    impressions: 1240000,
    ctr: 3.2,
    budgetRemaining: 780
  },
  campaigns: [
    {
      id: 1,
      name: 'Holiday Push 2024',
      budget: 5000,
      status: 'active',
      startDate: '2024-12-01'
    },
    {
      id: 2,
      name: 'Winter Product Launch',
      budget: 8500,
      status: 'active',
      startDate: '2024-11-28'
    },
    {
      id: 3,
      name: 'Brand Awareness Q4',
      budget: 3200,
      status: 'pending',
      startDate: '2024-12-05'
    },
    {
      id: 4,
      name: 'Mobile App Promo',
      budget: 6800,
      status: 'active',
      startDate: '2024-11-25'
    },
    {
      id: 5,
      name: 'Retargeting Campaign',
      budget: 2100,
      status: 'active',
      startDate: '2024-12-10'
    }
  ],
  recentActivity: [
    {
      title: 'Campaign "Holiday Push 2024" approved',
      time: '2 hours ago'
    },
    {
      title: 'Budget updated for Mobile App Promo',
      time: '5 hours ago'
    },
    {
      title: 'New GIF uploaded to Winter Product Launch',
      time: '1 day ago'
    },
    {
      title: 'Payment processed: $2,450 for November',
      time: '2 days ago'
    },
    {
      title: 'CTR increased to 3.2% across all campaigns',
      time: '3 days ago'
    }
  ]
};

/**
 * Format number with commas
 */
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/**
 * Calculate days since date
 */
function getDaysAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

/**
 * Render KPI Cards
 */
function renderKPICards() {
  const kpiGrid = document.getElementById('kpi-grid');
  const { stats } = dashboardData;
  
  const kpiCards = [
    {
      label: 'Total Spend',
      value: `$${formatNumber(stats.totalSpend)}`,
      change: '+12.5%',
      isPositive: true
    },
    {
      label: 'Impressions',
      value: `${(stats.impressions / 1000000).toFixed(1)}M`,
      change: '+8.3%',
      isPositive: true
    },
    {
      label: 'Click-Through Rate',
      value: `${stats.ctr}%`,
      change: '+0.5%',
      isPositive: true
    },
    {
      label: 'Budget Remaining',
      value: `$${formatNumber(stats.budgetRemaining)}`,
      change: '38.6% utilized',
      isPositive: false
    }
  ];
  
  kpiGrid.innerHTML = kpiCards.map(kpi => `
    <div class="kpi-card">
      <div class="kpi-label">${kpi.label}</div>
      <div class="kpi-value">${kpi.value}</div>
      <div class="kpi-change ${kpi.isPositive ? 'positive' : 'negative'}">
        <span>${kpi.isPositive ? '↑' : '↓'}</span> ${kpi.change}
      </div>
    </div>
  `).join('');
}

/**
 * Render Active Campaigns
 */
function renderCampaigns() {
  const campaignsList = document.getElementById('campaigns-list');
  const campaignCount = document.getElementById('campaign-count');
  const { campaigns } = dashboardData;
  
  const activeCampaigns = campaigns.filter(c => c.status === 'active' || c.status === 'pending');
  campaignCount.textContent = activeCampaigns.length;
  
  campaignsList.innerHTML = activeCampaigns.map(campaign => {
    const daysAgo = getDaysAgo(campaign.startDate);
    const statusClass = campaign.status === 'active' ? 'status-success' : 'status-pending';
    const statusText = campaign.status === 'active' ? 'Active' : 'Review';
    
    return `
      <div class="activity-item">
        <div class="activity-info">
          <div class="activity-title">${campaign.name}</div>
          <div class="activity-meta">Budget: $${formatNumber(campaign.budget)} • Started ${daysAgo} days ago</div>
        </div>
        <span class="activity-status ${statusClass}">${statusText}</span>
      </div>
    `;
  }).join('');
}

/**
 * Render Recent Activity
 */
function renderActivity() {
  const activityList = document.getElementById('activity-list');
  const { recentActivity } = dashboardData;
  
  activityList.innerHTML = recentActivity.map(activity => `
    <div class="activity-item">
      <div class="activity-info">
        <div class="activity-title">${activity.title}</div>
        <div class="activity-meta">${activity.time}</div>
      </div>
    </div>
  `).join('');
}

/**
 * Initialize Dashboard
 */
function initDashboard() {
  console.log('Loading dashboard data...');
  renderKPICards();
  renderCampaigns();
  renderActivity();
  console.log('Dashboard loaded successfully!');
}

// Load dashboard when DOM is ready
document.addEventListener('DOMContentLoaded', initDashboard);

// Auto-refresh data every 30 seconds (simulated)
setInterval(() => {
  console.log('Refreshing dashboard data...');
  // In a real app, this would fetch from API
  // For now, we just re-render with same data
  renderKPICards();
  renderCampaigns();
  renderActivity();
}, 30000);
