const express = require("express");
const router = express.Router();
const Product = require("../models/product.model");

// Add Product (admin use)
// router.post("/add", async (req, res) => {
//     try {
//         const product = await Product.create(req.body);
//         res.status(201).json(product);
//     } catch (error) {
//         res.status(400).json({ error: error.message });
//     }
// });
router.post("/add", async (req, res) => {
    try {
        console.log("BODY RECEIVED:", req.body);

        const product = new Product(req.body);
        await product.save();

        console.log("PRODUCT SAVED");

        res.status(201).json(product);

    } catch (error) {
        console.log("ERROR OCCURRED:", error);
        res.status(500).json({ error: error.message });
    }
});

// Get All Products
router.get("/", async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

module.exports = router;
