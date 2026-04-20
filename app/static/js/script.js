/**
 * DevOps Dashboard - CORE COMMAND V2.0
 * Enhanced monitoring with Chart.js and Terminal Simulation.
 */

let performanceChart;
const MAX_DATA_POINTS = 20;
const logBuffer = [];

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', () => {
    initChart();
    updateDashboard();
    
    // Auto-refresh data and logs
    setInterval(updateDashboard, 4000);
    setInterval(simulateSystemLogs, 3000);
});

/**
 * Initialize Chart.js Performance Chart
 */
function initChart() {
    const ctx = document.getElementById('performanceChart').getContext('2d');
    
    const gradientFill = ctx.createLinearGradient(0, 0, 0, 200);
    gradientFill.addColorStop(0, 'rgba(0, 242, 255, 0.2)');
    gradientFill.addColorStop(1, 'rgba(0, 242, 255, 0)');

    performanceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array(MAX_DATA_POINTS).fill(''),
            datasets: [{
                label: 'System Load %',
                data: Array(MAX_DATA_POINTS).fill(40),
                borderColor: '#00f2ff',
                borderWidth: 2,
                fill: true,
                backgroundColor: gradientFill,
                tension: 0.4,
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { display: false },
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#8b949e', font: { size: 10 } }
                }
            }
        }
    });
}

/**
 * Fetch and Update Dashboard Metrics
 */
async function updateDashboard() {
    const elements = {
        status: document.getElementById('app-status'),
        indicator: document.getElementById('status-indicator'),
        hostname: document.getElementById('hostname'),
        env: document.getElementById('environment'),
        time: document.getElementById('timestamp')
    };

    try {
        const response = await fetch('/api/status');
        if (!response.ok) throw new Error('API Sync Failed');
        
        const data = await response.json();

        // Update Text
        elements.status.innerText = data.status === 'UP' ? 'OPERATIONAL' : 'OFFLINE';
        elements.status.className = data.status === 'UP' ? 'status-up' : 'status-down';
        
        elements.hostname.innerText = data.hostname;
        elements.env.innerText = data.environment;
        elements.time.innerText = data.timestamp;

        // Update Indicator
        elements.indicator.className = 'status-indicator ' + (data.status === 'UP' ? 'status-indicator-up' : 'status-indicator-down');

        // Update Chart with simulated load variation
        updateChartData(Math.floor(Math.random() * 20) + 40); // 40-60 range

    } catch (error) {
        console.error('Sync Error:', error);
        addTerminalLog('CRITICAL: API SYNC ERROR - CHECKING NETWORK STACK', 'error');
        elements.status.innerText = 'SYNC ERROR';
        elements.status.className = 'status-down';
        elements.indicator.className = 'status-indicator status-indicator-down';
    }
}

/**
 * Push new data to Chart.js
 */
function updateChartData(newValue) {
    if (!performanceChart) return;
    
    performanceChart.data.datasets[0].data.push(newValue);
    performanceChart.data.datasets[0].data.shift();
    performanceChart.update('none'); // Update without animation for performance
}

/**
 * Simulate System Logs for the Terminal Component
 */
function simulateSystemLogs() {
    const logs = [
        { msg: "Checking cluster health metrics...", type: "" },
        { msg: "Request detected from ingress-controller", type: "success" },
        { msg: "Scaling analytics-worker-01: No action required", type: "" },
        { msg: "DB Connection Pool: 85% healthy", type: "success" },
        { msg: "Syncing repository rutuja9028/devops-dashboard", type: "warning" },
        { msg: "Metrics collection pulse: COMPLETE", type: "success" },
        { msg: "Worker process heartbeat: OK", type: "" },
        { msg: "Security scan in progress (Stage 1/4)", type: "" }
    ];

    const randomLog = logs[Math.floor(Math.random() * logs.length)];
    addTerminalLog(randomLog.msg, randomLog.type);
}

/**
 * Append a log line to the Terminal UI
 */
function addTerminalLog(message, type = "") {
    const terminal = document.getElementById('terminal-body');
    const timestamp = new Array(8).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join('');
    
    const line = document.createElement('div');
    line.className = `log-line ${type}`;
    line.innerHTML = `<span style="color: #6e7681; font-size: 0.7rem;">[${timestamp}]</span> > ${message}`;
    
    terminal.appendChild(line);
    
    // Auto-scroll
    terminal.scrollTop = terminal.scrollHeight;
    
    // Limit log history
    if (terminal.childNodes.length > 50) {
        terminal.removeChild(terminal.firstChild);
    }
}
