const express = require('express')

const httpApp = express()

// Set EJS as the view engine
httpApp.set('view engine', 'ejs');

// Serve static files from the 'public' folder
httpApp.use(express.static('public'));

httpApp.get('/', (req, res) => {
    res.render('index', {title: 'The Next Big App'})
})

httpApp.listen(3000)