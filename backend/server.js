const express = require("express");

const app = express();

const PORT = 5000;

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to Cart-It Home Page",
  });
});

app.get("/api/status",(req,res)=>{
    res.status(200).json({
        message:"The API is running successfully"
    })
})

app.get("/api/admin/status",(req,res)=>{
    res.status(200).json({
        "message":"Admin API is running Successfully"
    })
})

app.get("/api/products",(req,res)=>{
  res.status(200).json({
    "Laptop":50000,
    "Keyboard":1500,
    "Mouse":900
  })
})

app.get("/api/products/:id",(req,res)=>{
  res.status(200).json({
      id: req.params.id
  })
})

app.post("/api/products",(req,res)=>{
  res.status(200).json({
    products : req.body
  })
})

app.listen(PORT, () => {
  console.log("Server Started");
});
