const express = require('express');
const path = require('path');
const bodyParser = require('body-parser'); // new
const app = express();
const PORT = 3000;

// Middleware
app.use('/public', express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json());  // to parse JSON data from POST body

// Existing GET routes for HTML pages here ...
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'views', 'home.html')));
app.get('/services', (req, res) => res.sendFile(path.join(__dirname, 'views', 'services.html')));
app.get('/review', (req, res) => res.sendFile(path.join(__dirname, 'views', 'review.html')));
app.get('/about', (req, res) => res.sendFile(path.join(__dirname, 'views', 'about.html')));

// New POST route for enquiry form submission
app.post('/api/enquiry', (req, res) => {
    const { name, email, phone, message } = req.body;

    // Basic validation
    if (!name || !email || !phone || !message) {
        return res.status(400).json({ success: false, error: 'All fields are required' });
    }

    // TODO: Save enquiry to database or send email here
    console.log('New enquiry:', req.body);

    // Respond success
    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});
