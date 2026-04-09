const { MongoClient } = require('mongodb');
const uri = "mongodb://shop:shop123@ac-yfvvlz4-shard-00-00.xzgsoug.mongodb.net:27017,ac-yfvvlz4-shard-00-01.xzgsoug.mongodb.net:27017,ac-yfvvlz4-shard-00-02.xzgsoug.mongodb.net:27017/?ssl=true&replicaSet=atlas-132pnd-shard-0&authSource=admin&appName=Cluster0";

async function checkData() {
    const client = new MongoClient(uri);
    try {
        await client.connect();
        const db = client.db("flower").collection("flowers");
        const items = await db.find({}).limit(5).toArray();
        console.log(JSON.stringify(items, null, 2));
    } finally {
        await client.close();
    }
}
checkData().catch(console.error);
