const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
require('dotenv').config();
const app = express();
const port = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
//   
// 
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.5cco7jl.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});


async function run() {
    try {
        // Connect the client to the server	(optional starting in v4.7)
        await client.connect();
        const db = client.db("shoesStore_DB");
        const allShoesCollection = db.collection("allShoes")

        // create api
        // allshoes api
        app.get('/products', async (req, res) => {
            const result = await allShoesCollection.find().toArray()
            res.send(result);
        })
        // deatails product api
        app.get('/products/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const result = await allShoesCollection.findOne(query);
            res.send(result);
        })
        // delete product api
        app.delete('/products/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const result = await allShoesCollection.deleteOne(query);
            res.send(result);
        })

        app.get('/manageProducts', async (req, res) => {
            const email = req.query.email;
            const result = await allShoesCollection.find({ created_by: email }).toArray();
            res.send(result)
        })


        // search api
        app.get('/search', async (req, res) => {
            const searchText = req.query.search
            const result = await allShoesCollection.find({ title: { $regex: searchText, $options: "i" } }).toArray()
            res.send(result)
        })


        // add product database api
        app.post('/addProduct', async (req, res) => {
            const newAdd = req.body;
            console.log(newAdd)
            const result = await allShoesCollection.insertOne(newAdd);
            res.send(result);
        })










        // Send a ping to confirm a successful connection
        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
    }
}
run().catch(console.dir);

app.get('/', (req, res) => {
    res.send('Hello express server connected')
})

app.listen(port, () => {
    console.log(`server running  on port ${port}`)
})