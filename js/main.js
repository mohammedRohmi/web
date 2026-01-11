const ctx = document.getElementById('lineChart');

if (ctx) {
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [
                {
                    label: 'Purchase',
                    data: [30, 45, 35, 50, 40, 55],
                    borderColor: 'green',
                    tension: 0.4
                },
                {
                    label: 'Sales',
                    data: [40, 60, 50, 65, 70, 60],
                    borderColor: 'red',
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { labels: { color: '#fff' } }
            },
            scales: {
                x: { ticks: { color: '#fff' } },
                y: { ticks: { color: '#fff' } }
            }
        }
    });
}
