console.log('Host application started');

// Sample datasets
const barChartData = [
  { name: 'A', value: 30 },
  { name: 'B', value: 80 },
  { name: 'C', value: 45 },
  { name: 'D', value: 60 },
  { name: 'E', value: 20 },
  { name: 'F', value: 90 }
];

const lineChartData = Array.from({ length: 20 }, (_, i) => ({
  x: i,
  y: Math.sin(i / 2) * 50 + 50 + Math.random() * 10
}));

let currentBarData = [...barChartData];
let currentLineData = [...lineChartData];

// Function to update status message
function updateStatus(message, isError = false) {
  const statusEl = document.getElementById('status');
  statusEl.textContent = message;
  statusEl.className = isError ? 'status error' : 'status';
}

// Function to clear the chart container
function clearChart() {
  const container = document.getElementById('chart-container');
  container.innerHTML = '';
}

// Function to load and display bar chart
async function loadBarChart() {
  try {
    console.log('loadBarChart()');

    updateStatus('Loading bar chart from remote...');

    // Dynamically import the remote D3 module
    const { createBarChart } = await import('d3Remote/d3Visualization');

    clearChart();

    // Create the chart
    const svg = createBarChart(currentBarData, {
      width: 800,
      height: 400,
      color: '#4CAF50',
      yLabel: 'Value'
    });

    // Append to container
    const container = document.getElementById('chart-container');
    container.appendChild(svg);

    updateStatus('Bar chart loaded successfully from remote module!');
  } catch (error) {
    console.error('Error loading bar chart:', error);
    updateStatus(`Error: ${error.message}`, true);
  }
}

// Function to load and display line chart
async function loadLineChart() {
  try {
    updateStatus('Loading line chart from remote...');

    // Dynamically import the remote D3 module
    const { createLineChart } = await import('d3Remote/d3Visualization');

    clearChart();

    // Create the chart
    const svg = createLineChart(currentLineData, {
      width: 800,
      height: 400,
      color: '#2196F3',
      strokeWidth: 3
    });

    // Append to container
    const container = document.getElementById('chart-container');
    container.appendChild(svg);

    updateStatus('Line chart loaded successfully from remote module!');
  } catch (error) {
    console.error('Error loading line chart:', error);
    updateStatus(`Error: ${error.message}`, true);
  }
}

// Function to generate random data
function generateRandomData() {
  currentBarData = barChartData.map(item => ({
    ...item,
    value: Math.floor(Math.random() * 100)
  }));

  currentLineData = Array.from({ length: 20 }, (_, i) => ({
    x: i,
    y: Math.sin(i / 2) * 50 + 50 + Math.random() * 20
  }));

  updateStatus('Random data generated! Click a chart button to visualize it.');
}

// Set up event listeners
// Note: No need for DOMContentLoaded since this module is loaded dynamically after the DOM is ready
document.getElementById('load-bar-chart').addEventListener('click', loadBarChart);
document.getElementById('load-line-chart').addEventListener('click', loadLineChart);
document.getElementById('random-data').addEventListener('click', generateRandomData);
