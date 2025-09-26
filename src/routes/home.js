const express = require('express');
const router = express.Router();

router.get('/home', (req, res) => {
    // In a real app, you might fetch this data from a database
    const viewData = {
        title: 'Dashboard',
        username: 'User', // This would come from authentication
        stats: {
            projects: 5,
            tasks: 12,
            messages: 3
        }
    };
    
    res.render('home', viewData);
});

// Redirect root to home
router.get('/', (req, res) => {
    res.redirect('/home');
});

module.exports = router;