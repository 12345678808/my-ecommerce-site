const express = require('express')
const app = express()

const port = 5005
const cors = require('cors');

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello World!')
})


const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = "mongodb://shop:shop123@ac-yfvvlz4-shard-00-00.xzgsoug.mongodb.net:27017,ac-yfvvlz4-shard-00-01.xzgsoug.mongodb.net:27017,ac-yfvvlz4-shard-00-02.xzgsoug.mongodb.net:27017/?ssl=true&replicaSet=atlas-132pnd-shard-0&authSource=admin&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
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
    // Send a ping to confirm a successful connection
    const db = client.db("flower").collection("flowers");

    // Send a ping to confirm a successful connection
    app.post("/cosmetic-upload",async(req,res)=>{
      const data=req.body;
      const result=await db.insertOne(data);
      res.send(result);
    })
    app.get("/cosmetic-list",async(req,res)=>{
      const eyeliner=db.find();
    const result=await eyeliner.toArray();
    res.send(result);
   })
   app.get("/cosmetic-list/:id",async(req,res)=>{
  const id=req.params.id;
  const filter={_id:new ObjectId(id)};
  const result=await db.findOne(filter);
  res.send(result);
  })
  
app.patch("/cosmetic-update/:id",async(req,res)=>{
  const id=req.params.id;
  const data = req.body;
  const cosfilter={_id:new ObjectId(id)};

  const updateDoc={
   $set:{
 ...data
    },
   }
    const options={upsert:true};
      const result=await db.updateOne(cosfilter,updateDoc,options);
      res.send(result);
    })
    app.delete('/cosmetic-remove/:id',async(req,res)=>{
      const id=req.params.id;
      const filter={_id:new ObjectId(id)};
      const result=await db.deleteOne(filter);
      res.status(200).json({success:true,message:"data deleted successfilly",result});
  })
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    //await client.close();
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
