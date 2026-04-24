document.addEventListener('DOMContentLoaded', () => {
    // Menu Toggle Logic
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');

    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }

    // Chart Global Defaults
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Inter', sans-serif";

    // 1. Line Chart: Horas Trabalhadas vs Horas Extras
    const hoursCtx = document.getElementById('hoursChart');
    if (hoursCtx) {
        new Chart(hoursCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
                datasets: [
                    {
                        label: 'Horas Regulares',
                        data: [15000, 15500, 15200, 16000, 15800, 16200],
                        borderColor: '#3b82f6', // accent-blue
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'Horas Extras',
                        data: [1200, 1350, 1100, 1500, 1400, 1600],
                        borderColor: '#ef4444', // accent-red
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)'
                        }
                    },
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)'
                        }
                    }
                }
            }
        });
    }

    // 2. Doughnut Chart: Distribuição de Efetivo
    const staffCtx = document.getElementById('staffChart');
    if (staffCtx) {
        new Chart(staffCtx, {
            type: 'doughnut',
            data: {
                labels: ['Portaria', 'Limpeza', 'Zeladoria', 'Supervisão'],
                datasets: [{
                    data: [550, 480, 150, 68],
                    backgroundColor: [
                        '#3b82f6', // blue
                        '#10b981', // green
                        '#8b5cf6', // purple
                        '#f59e0b'  // yellow/amber
                    ],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                },
                cutout: '75%'
            }
        });
    }

    // 3. Bar Chart: Ocorrências por Cliente (Top 5)
    const incidentsCtx = document.getElementById('incidentsChart');
    if (incidentsCtx) {
        new Chart(incidentsCtx, {
            type: 'bar',
            data: {
                labels: ['Condomínio Alpha', 'Ed. Corporate', 'Shopping Sul', 'Hospital Central', 'Cond. Beta'],
                datasets: [{
                    label: 'Número de Ocorrências',
                    data: [12, 9, 7, 5, 4],
                    backgroundColor: '#8b5cf6', // purple
                    borderRadius: 6,
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }
});
