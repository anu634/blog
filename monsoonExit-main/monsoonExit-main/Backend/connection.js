const mongoose = require("mongoose");

mongoose
  .connect("mongodb+srv://anukrishna4anu2005:anukrishna@cluster0.ekiv3un.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => {
    console.log(" Connected to MongoDB Atlas");
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });