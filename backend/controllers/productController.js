import { sql } from "../config/db.js";




export const getProducts = async (req, res) => {
    try{
        const { category } = req.query;
        let products;
        if (category) {
            products = await sql`
                SELECT * FROM products
                WHERE category = ${category}
                ORDER BY created_at DESC
            `;
        } else {
            products = await sql`
                SELECT * FROM products
                ORDER BY created_at DESC
            `;
        }
        console.log('Fetched products:', products);
        res.status(200).json({success: true, data: products});
    }catch(error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ message: 'Internal server error' });
}
};
export const createProduct =async (req, res) => {

    const {name, image, price} = req.body;
    if (!name || !image || !price) {
        return res.status(400).json({ success:false, message: 'All fields are required' });
    }

    try {
        
        const newProduct = await sql`
            INSERT INTO products (name, image, price)
            VALUES (${name}, ${image}, ${price})
            RETURNING *
        `;
        console.log('Product created:', newProduct[0]);
        res.status(201).json({ success: true, data: newProduct[0] });
    } catch (error) {
        console.error('Error creating product:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};  

export const getProduct = async(req, res) => {

    const {id} = req.params;
    if (!id) {
        return res.status(400).json({ success: false, message: 'Product ID is required' });
    }

    try {
        const product = await sql`
            SELECT * FROM products WHERE id = ${id}
        `;

        if (product.length === 0) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        console.log('Fetched product:', product[0]);
        res.status(200).json({ success: true, data: product[0] });
    } catch (error) {
        console.error('Error fetching product:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
    
};



export const updateProduct =async (req, res) =>{
    const { id } = req.params;
    const { name, image, price } = req.body;
    try{
        const updateProduct=await sql`
            UPDATE products
            SET name = ${name}, image = ${image}, price = ${price}
            WHERE id = ${id}
            RETURNING *
        `;
        if(updateProduct.length === 0) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        res.status(200).json({ success: true, data: updateProduct[0] });
    }catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({ message: 'Internal server error' });
    }

};
export const deleteProduct = async(req, res) => {

    const {id} = req.params;

    try{
        const deleteProduct =await sql`
        Delete FROM products
        WHERE id=${id}
        RETURNING *
        `;
        if(deleteProduct.length===0){
            res.status(404).json({success:false, message: 'Product not found'});

        }
        res.status(200).json({status:true, data: deleteProduct[0]});

    }catch(error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};