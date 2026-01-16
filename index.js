import express from 'express'

const app = express()
const port = 3000

// IMPORTANT: Middleware to parse JSON bodies
app.use(express.json()) 

let teaData = []
let nextId = 1

// Create tea
app.post('/teas', (req, res) => {
    const { name, price } = req.body
    const newTea = { id: nextId++, name, price }
    teaData.push(newTea)
    res.status(201).send(newTea)
})

// Get single tea
app.get('/teas/:id', (req, res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id))
    if (!tea) return res.status(404).send('Tea not found')
    res.status(200).send(tea)
})

// Update tea
app.put('/teas/:id', (req, res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id))
    if (!tea) return res.status(404).send('Tea not Found')
    
    const { name, price } = req.body
    tea.name = name
    tea.price = price
    res.status(200).send(tea)
})

// Delete tea
app.delete('/teas/:id', (req, res) => {
    const index = teaData.findIndex(t => t.id === parseInt(req.params.id))
    if (index === -1) return res.status(404).send('tea not found')
    
    teaData.splice(index, 1)
    return res.status(200).send('tea deleted successfully')
})

app.listen(port, () => {
    console.log(`Server is running at port:${port}...`)
})
