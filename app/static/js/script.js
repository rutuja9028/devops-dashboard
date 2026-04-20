/**
 * DevOps Dashboard - Real-time Status Monitoring
 * Handles fetching data from the backend API and updating the DOM elements.
 */

async function updateDashboard() {
    const statusText = document.getElementById('app-status');
    const statusIndicator = document.getElementById('status-indicator');
    const hostnameText = document.getElementById('hostname');
    const envText = document.getElementById('environment');
    const timestampText = document.getElementById('timestamp');

    try {
        const response = await fetch('/api/status');
        if (!response.ok) throw new Error('Network response was not ok');
        
        const data = await response.json();

        // Update Text Content
        statusText.innerText = data.status;
        statusText.className = data.status === 'UP' ? 'status-up' : 'status-down';
        
        hostnameText.innerText = data.hostname;
        envText.innerText = data.environment;
        timestampText.innerText = data.timestamp;

        // Update Visual Indicator
        statusIndicator.className = 'status-indicator ' + (data.status === 'UP' ? 'status-indicator-up' : 'status-indicator-down');

    } catch (error) {
        console.error('Error fetching dashboard status:', error);
        statusText.innerText = 'OFFLINE';
        statusText.className = 'status-down';
        statusIndicator.className = 'status-indicator status-indicator-down';
    }
}

// Initialize and Set Interval
document.addEventListener('DOMContentLoaded', () => {
    // Initial fetch
    updateDashboard();

    // Auto-refresh every 5 seconds
    setInterval(updateDashboard, 5000);
});
