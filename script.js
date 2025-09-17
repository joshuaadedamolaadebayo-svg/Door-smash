document.addEventListener('DOMContentLoaded', () => {
    // Function to generate a random hex color for the background
    function getRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    // Change the background color every 10 seconds
    setInterval(() => {
        document.body.style.backgroundColor = getRandomColor();
    }, 10000);

    const form = document.getElementById('service-request-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevents the page from refreshing on form submission

        // In a real application, you would send this data to a server.
        const name = document.getElementById('name').value;
        const serviceType = document.getElementById('service-type').value;

        // Display a message to the user
        alert(`Thank you, ${name}! Your request for ${serviceType} has been received.`);

        // Clear the form fields after submission
        form.reset();
    });
});