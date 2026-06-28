const express = require("express");
const app = express();
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const port = process.env.PORT || 4000;


// Middleware

app.use(cors());
app.use(express.json());



// crud-express-class-50
// q2MKm6fSKmIMRJb5

const uri = `mongodb+srv://crud-express-class-50:q2MKm6fSKmIMRJb5@cluster0.qjn3xw1.mongodb.net/?appName=Cluster0`;

// mongodb+srv://crud-express-class-50:q2MKm6fSKmIMRJb5@cluster0.qjn3xw1.mongodb.net/?appName=Cluster0



const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});


const run = async () => {
    try{


      // const db = client.db('crud_cls50');
      // const usersCollection = db.collection('users');



      // app.get('/users', async(req ,res ) =>{
      //   const cursor = usersCollection.find();
      //   const result = await cursor.toArray();
      //   res.send(result);
      // }  )

      // const db = client.db('crud_cls50');
      // const usersCollection =db.collection('users');

      // app.get('/users' , async(req ,res )=> {
      //   const cursor = usersCollection.find();
      //   const result = await cursor.toArray();
      //   res.send(result)
      // })


    const db =client.db('crud_cls50');
    const usersCollection =db.collection('users');

    // user api
    app.get('/users' , async(req ,res)=> {
      const cursor = usersCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    })

    app.get('/users/:id' , async (req ,res ) =>{
      const id = req.params.id;
      const query ={
        _id : new ObjectId(id)
      }
      const user = await usersCollection.findOne(query);
      res.send(user)
    })
    
    // book api 
    const bookCollection = db.collection('books')

    app.get('/books' , async(req ,res) => {
      const find = bookCollection.find();
      const result =  await find.toArray();
      res.send(result);
    } );

    app.get('/books/:id' , async (req ,res) => {
      const id = req.params.id;
      const query = {
        _id : new ObjectId(id)
      };
      const book = await bookCollection.findOne(query)
      res.send(book)
    });
 


    // // connect to db
    // const db =client.db('DB_NAME');
    // // connect to DB collection 
    // const dbCollectionName = db.collection('collection_name');
    // // create api 
    // app.get('/routeName' , async (req ,res ) => {
    //   // call db collection and find all data 
    //   const cursor = dbCollectionName.find();
    //   // all data find ad convert to array of obj
    //   const result = await cursor.toArray();
    //   // send the response 
    //   res.send(result)
    // })


      // Connect the client to the server	(optional starting in v4.7)
      await client.connect();
      // Send a ping to confirm a successful connection
      await client.db("admin").command({ ping: 1 });
      console.log(
        "Pinged your deployment. You successfully connected to MongoDB!",
      );
    }finally{
      // Ensures that the client will close when you finish/error
    //   await client.close();
    }

}

run().catch(console.dir)




app.get("/", (req, res) => {
  res.send("this is CRUD server with express js");
});

app.listen(port, () => {
  console.log(`This server running on ${port}`);
});
