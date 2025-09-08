import express from express

const httpApp = express()

httpApp.get('/', (req, res) => {
    res.send('Sweet App Bro. Do you run Linux?')
})

httpApp.listen(3000)