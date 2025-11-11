const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

router.get('/', async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/', async (req, res) => {
    if(!req.body.name || !req.body.price) {
        return res.status(400).json({ error: 'Missing required fields' });
    }
    const newProduct = new Product({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price
    });
    try{
        const product = await newProduct.save();
        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
    });


router.put('/:id',async(req,res)=>{
    try{
        const updatedProduct=await Product.findByIdAndUpdate(req.params.id,
            req.body,{new:true, runValidators:true}
        );
        if(!updatedProduct){
            return res.status(404).json({message:"Product not found"});
        }
        res.json(updatedProduct);

        }catch(error){
           res.status(500).json({error:error.message}) ;

        }
});
    
router.delete('/:id', async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.sendStatus(204);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;