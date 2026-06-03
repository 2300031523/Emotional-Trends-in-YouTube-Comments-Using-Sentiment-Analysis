async function analyze() {

    const url = document.getElementById("videoUrl").value;

    const response = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ url: url })
    });

    const data = await response.json();

    document.getElementById("resultsSection").style.display = "block";

    const ctx = document.getElementById('pieChart').getContext('2d');

    document.getElementById("total").innerText = data.total;
document.getElementById("pos").innerText = data.positive;
document.getElementById("neg").innerText = data.negative;
document.getElementById("neu").innerText = data.neutral;

    new Chart(ctx, {
    type: 'doughnut',   // 🔥 donut style

    data: {
        labels: ['Positive', 'Negative', 'Neutral'],
        datasets: [{
            data: [data.positive, data.negative, data.neutral],
            backgroundColor: ['#00C853', '#D50000', '#FFD600'],
            borderWidth: 2
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '60%',   // 🔥 makes donut hole size

        animation: {
            animateRotate: true,
            duration: 1500,
            easing: 'easeOutBounce'   // 🔥 smooth animation
        },

        plugins: {
            legend: {
                labels: {
                    color: '#ffffff',
                    font: {
                        size: 16,
                        weight: 'bold'
                    }
                }
            },

            datalabels: {
                color: '#ffffff',
                font: {
                    weight: 'bold',
                    size: 18
                },
                formatter: (value, context) => {
                    const total = context.chart.data.datasets[0].data
                        .reduce((a, b) => a + b, 0);
                    const percentage = ((value / total) * 100).toFixed(1) + '%';
                    return percentage;
                }
            }
        }
    },

    plugins: [ChartDataLabels]
});
}