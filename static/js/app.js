// Charts
let overviewChart, historicalChart, predictionChart, simulationChart, comparisonChart;

// Format number
function formatNumber(num) {
    return new Intl.NumberFormat('id-ID').format(Math.round(num));
}

// Show section
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.style.display = 'none';
    });
    
    // Show selected section
    document.getElementById(sectionId).style.display = 'block';
    
    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    if (event && event.target) {
        event.target.classList.add('active');
    }
}

// Initialize dashboard metrics
function initMetrics() {
    if (window.appData && window.appData.df) {
        const data = window.appData;
        const df = data.df;
        const lastPop = df.population[df.population.length - 1];
        
        document.getElementById('last-population').textContent = formatNumber(lastPop);
        document.getElementById('growth-rate').textContent = data.r_est.toFixed(6);
        document.getElementById('birth-rate').textContent = data.b_est.toFixed(6);
        document.getElementById('death-rate').textContent = data.d_est.toFixed(6);
        
        // Parameters
        document.getElementById('param-P0').textContent = formatNumber(data.P0_est);
        document.getElementById('param-r').textContent = data.r_est.toFixed(6);
        document.getElementById('param-b').textContent = data.b_est.toFixed(6);
        document.getElementById('param-d').textContent = data.d_est.toFixed(6);
    }
}

// Create Overview Chart
function createOverviewChart() {
    if (!window.appData) return;
    const data = window.appData;
    const ctx = document.getElementById('overviewChart').getContext('2d');
    
    overviewChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.df.year,
            datasets: [{
                label: 'Data Historis',
                data: data.df.population,
                borderColor: 'rgb(31, 119, 180)',
                backgroundColor: 'rgba(31, 119, 180, 0.1)',
                tension: 0.1,
                pointRadius: 4
            }, {
                label: 'Prediksi Model',
                data: data.pred_population,
                borderColor: 'rgb(255, 127, 14)',
                backgroundColor: 'rgba(255, 127, 14, 0.1)',
                borderDash: [5, 5],
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + formatNumber(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function(value) {
                            return formatNumber(value);
                        }
                    }
                }
            }
        }
    });
}

// Create Historical Chart
function createHistoricalChart() {
    if (!window.appData) return;
    const data = window.appData;
    const ctx = document.getElementById('historicalChart').getContext('2d');
    
    historicalChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.df.year,
            datasets: [{
                label: 'Populasi',
                data: data.df.population,
                borderColor: 'rgb(31, 119, 180)',
                backgroundColor: 'rgba(31, 119, 180, 0.1)',
                tension: 0.1,
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'Populasi: ' + formatNumber(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function(value) {
                            return formatNumber(value);
                        }
                    }
                }
            }
        }
    });

    // Populate table
    const tbody = document.getElementById('historicalTableBody');
    tbody.innerHTML = '';
    data.df.year.forEach((year, index) => {
        const row = tbody.insertRow();
        row.insertCell(0).textContent = year;
        row.insertCell(1).textContent = formatNumber(data.df.population[index]);
    });
}

// Create Prediction Chart
function createPredictionChart() {
    if (!window.appData) return;
    const data = window.appData;
    const ctx = document.getElementById('predictionChart').getContext('2d');
    
    predictionChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.future_years,
            datasets: [{
                label: 'Data Historis',
                data: data.df.population.map((pop, idx) => ({
                    x: data.df.year[idx],
                    y: pop
                })),
                borderColor: 'rgb(31, 119, 180)',
                backgroundColor: 'rgba(31, 119, 180, 0.1)',
                pointRadius: 5,
                showLine: false
            }, {
                label: 'Prediksi Birth-Death Model',
                data: data.pred_population,
                borderColor: 'rgb(255, 127, 14)',
                backgroundColor: 'rgba(255, 127, 14, 0.1)',
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + formatNumber(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function(value) {
                            return formatNumber(value);
                        }
                    }
                }
            }
        }
    });
}

// Create Simulation Chart
function createSimulationChart() {
    if (!window.appData) return;
    const data = window.appData;
    const ctx = document.getElementById('simulationChart').getContext('2d');
    
    simulationChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.sim_years,
            datasets: [{
                label: 'Data Historis',
                data: data.df.population.map((pop, idx) => ({
                    x: data.df.year[idx],
                    y: pop
                })),
                borderColor: 'rgb(31, 119, 180)',
                backgroundColor: 'rgba(31, 119, 180, 0.1)',
                pointRadius: 5,
                showLine: false
            }, {
                label: 'Simulasi Iteratif Birth-Death',
                data: data.sim_population,
                borderColor: 'rgb(44, 160, 44)',
                backgroundColor: 'rgba(44, 160, 44, 0.1)',
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + formatNumber(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function(value) {
                            return formatNumber(value);
                        }
                    }
                }
            }
        }
    });
}

// Create Comparison Chart
function createComparisonChart() {
    if (!window.appData) return;
    const data = window.appData;
    const ctx = document.getElementById('comparisonChart').getContext('2d');
    
    comparisonChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.future_years,
            datasets: [{
                label: 'Data Historis',
                data: data.df.population.map((pop, idx) => ({
                    x: data.df.year[idx],
                    y: pop
                })),
                borderColor: 'rgb(31, 119, 180)',
                pointRadius: 4,
                showLine: false
            }, {
                label: 'Prediksi Eksponensial',
                data: data.pred_population,
                borderColor: 'rgb(255, 127, 14)',
                borderDash: [5, 5],
                tension: 0.1
            }, {
                label: 'Simulasi Iteratif',
                data: data.sim_population,
                borderColor: 'rgb(44, 160, 44)',
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + formatNumber(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function(value) {
                            return formatNumber(value);
                        }
                    }
                }
            }
        }
    });
}

// Load statistics
async function loadStatistics() {
    if (!window.appData) return;
    const data = window.appData;
    try {
        const response = await fetch('/api/statistics');
        const stats = await response.json();
        
        const tbody = document.getElementById('statsTableBody');
        tbody.innerHTML = `
            <tr>
                <td><strong>Minimum</strong></td>
                <td>${formatNumber(stats.min)}</td>
            </tr>
            <tr>
                <td><strong>Maksimum</strong></td>
                <td>${formatNumber(stats.max)}</td>
            </tr>
            <tr>
                <td><strong>Rata-rata</strong></td>
                <td>${formatNumber(stats.mean)}</td>
            </tr>
            <tr>
                <td><strong>Median</strong></td>
                <td>${formatNumber(stats.median)}</td>
            </tr>
            <tr>
                <td><strong>Standar Deviasi</strong></td>
                <td>${formatNumber(stats.std)}</td>
            </tr>
        `;
        
        document.getElementById('year-range').textContent = `${stats.first_year} - ${stats.last_year}`;
        document.getElementById('total-data').textContent = data.df.year.length;
        document.getElementById('min-pop').textContent = formatNumber(stats.min);
        document.getElementById('max-pop').textContent = formatNumber(stats.max);
    } catch (error) {
        console.error('Error loading statistics:', error);
    }
}

// Custom Prediction Chart
let customPredictionChart = null;

// Handle Prediction Form
document.addEventListener('DOMContentLoaded', function() {
    const predictionForm = document.getElementById('predictionForm');
    if (predictionForm) {
        predictionForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const P0 = parseFloat(document.getElementById('inputP0').value);
            const r = parseFloat(document.getElementById('inputR').value);
            const startYear = parseInt(document.getElementById('inputStartYear').value);
            const endYear = parseInt(document.getElementById('inputEndYear').value);
            
            try {
                const response = await fetch('/api/predict', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ P0, r, start_year: startYear, end_year: endYear })
                });
                
                const result = await response.json();
                
                if (result.success) {
                    displayPredictionResult(result);
                } else {
                    alert('Error: ' + result.error);
                }
            } catch (error) {
                alert('Error: ' + error.message);
            }
        });
    }

    // Handle Simulation Form
    const simulationForm = document.getElementById('simulationForm');
    if (simulationForm) {
        simulationForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const P0 = parseFloat(document.getElementById('inputP0Sim').value);
            const b = parseFloat(document.getElementById('inputB').value);
            const d = parseFloat(document.getElementById('inputD').value);
            const startYear = parseInt(document.getElementById('inputStartYearSim').value);
            const endYear = parseInt(document.getElementById('inputEndYearSim').value);
            
            try {
                const response = await fetch('/api/simulate', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ P0, b, d, start_year: startYear, end_year: endYear })
                });
                
                const result = await response.json();
                
                if (result.success) {
                    displaySimulationResult(result);
                } else {
                    alert('Error: ' + result.error);
                }
            } catch (error) {
                alert('Error: ' + error.message);
            }
        });
    }
});

// Display Prediction Result
function displayPredictionResult(result) {
    // Show result info
    document.getElementById('resultInfo').style.display = 'block';
    document.getElementById('resultParams').innerHTML = `
        <ul class="mb-0">
            <li>P₀ = ${formatNumber(result.parameters.P0)}</li>
            <li>r = ${result.parameters.r.toFixed(6)}</li>
            <li>Tahun: ${result.parameters.start_year} - ${result.parameters.end_year}</li>
        </ul>
    `;
    
    // Update chart
    const ctx = document.getElementById('customPredictionChart').getContext('2d');
    
    if (customPredictionChart) {
        customPredictionChart.destroy();
    }
    
    customPredictionChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: result.years,
            datasets: [{
                label: 'Prediksi Populasi',
                data: result.predictions,
                borderColor: 'rgb(255, 127, 14)',
                backgroundColor: 'rgba(255, 127, 14, 0.1)',
                tension: 0.1,
                pointRadius: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'Populasi: ' + formatNumber(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function(value) {
                            return formatNumber(value);
                        }
                    }
                }
            }
        }
    });
    
    // Update table
    const tbody = document.getElementById('resultTableBody');
    tbody.innerHTML = '';
    result.years.forEach((year, index) => {
        const row = tbody.insertRow();
        row.insertCell(0).textContent = year;
        row.insertCell(1).textContent = formatNumber(result.predictions[index]);
    });
}

// Display Simulation Result
function displaySimulationResult(result) {
    // Show result info
    document.getElementById('resultInfo').style.display = 'block';
    document.getElementById('resultParams').innerHTML = `
        <ul class="mb-0">
            <li>P₀ = ${formatNumber(result.parameters.P0)}</li>
            <li>b (Birth Rate) = ${result.parameters.b.toFixed(6)}</li>
            <li>d (Death Rate) = ${result.parameters.d.toFixed(6)}</li>
            <li>r (Net Growth) = ${result.parameters.r.toFixed(6)}</li>
            <li>Tahun: ${result.parameters.start_year} - ${result.parameters.end_year}</li>
        </ul>
    `;
    
    // Update chart
    const ctx = document.getElementById('customPredictionChart').getContext('2d');
    
    if (customPredictionChart) {
        customPredictionChart.destroy();
    }
    
    customPredictionChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: result.years,
            datasets: [{
                label: 'Simulasi Populasi',
                data: result.population,
                borderColor: 'rgb(44, 160, 44)',
                backgroundColor: 'rgba(44, 160, 44, 0.1)',
                tension: 0.1,
                pointRadius: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'Populasi: ' + formatNumber(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function(value) {
                            return formatNumber(value);
                        }
                    }
                }
            }
        }
    });
    
    // Update table
    const tbody = document.getElementById('resultTableBody');
    tbody.innerHTML = '';
    result.years.forEach((year, index) => {
        const row = tbody.insertRow();
        row.insertCell(0).textContent = year;
        row.insertCell(1).textContent = formatNumber(result.population[index]);
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    if (window.appData && window.appData.df) {
        initMetrics();
        createOverviewChart();
        createHistoricalChart();
        createPredictionChart();
        createSimulationChart();
        createComparisonChart();
        loadStatistics();
    }
});

