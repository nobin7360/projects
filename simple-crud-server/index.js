const express = require("express");
const app = express();
const { MongoClient, ServerApiVersion } = require("mongodb");
const cors = require("cors");
const port = process.env.PORT || 3000;

//middlewire
app.use(cors());
app.use(express.json());

const uri =
  "mongodb+srv://simpleDBUser:6i0CYfx3UZunTuIP@cluster0.bt8kiwp.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

app.get("/", (req, res) => {
  res.send("SImple crud server is running");
});

async function run() {
  try {
    await client.connect();

    app.post("/users", (req, res) => {
      const newUser = req.body;
      console.log("User info: ", newUser);
    });

    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinned your deployment. you successfully connected to mongoDB!",
    );
  } finally {
  }
}

run().catch(console.dir);

app.listen(port, () => {
  console.log(`simple crud server is runnnig on port${port}`);
});
