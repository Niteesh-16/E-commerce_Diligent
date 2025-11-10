import {create} from 'zustand';
import axios from 'axios';

import {toast} from 'react-hot-toast';
const BASE_URL="http://localhost:3000";


export const useProductStore = create((set,get) => ({
  
  //products state
    products:[],
    loading:false,
    error:null,
    currentProduct: null, //to store the current product being viewed or edited



    //form data

    formData:{
        name: "",
        price: "",
        image: ""
       
        
    },
    setFormData: (formData) => set({formData}), //to update form data
    resetForm: ()=>set({formData: {name: "", price: "", image: ""}}),//to reset form data


    addProduct: async (e) => {
        e.preventDefault();
        set({loading:true, error:null});
        
        try {
            const {formData}=get();
            await axios.post(`${BASE_URL}/api/products`, formData);
            await get().fetchProducts(); //fetch products after adding a new product
            get().resetForm(); //reset form data after adding a new product
            toast.success("Product added successfully");
            document.getElementById('add_product_modal').close(); //close the modal after adding a new product
        } catch (error) {
            console.log("Error in adding product:", error);
            toast.error("Something went wrong while adding the product");
        }

    },


    fetchProducts: async (category) => {
        set({loading:true, error:null});

        try {
            const params = category ? { category } : {};
            const response = await axios.get(`${BASE_URL}/api/products`, { params });
            set({products: response.data.data, error:null});//here the first data is the axios data and the second data is the data from the API
        } catch (err) {
            if(err.status==429) set({error:"Too many requests", products:[]});
         
            else set({error: "An error occurred while fetching products", products: []});
            toast.error("Something went wrong while fetching products");

        } finally{
            set({loading:false});
        }
    },

    deleteProduct: async (id)=>{
        set({loading:true, error:null});

        try {
            await axios.delete(`${BASE_URL}/api/products/${id}`);
            set(prev => ({products: prev.products.filter(product => product.id !== id)}));

            toast.success("Product deleted successfully");


        } catch (err) {
           console.log("Error deleting product:", err);
            
           toast.error("Something went wrong while deleting the product");

        } finally {
            set({loading:false});
        }
    },

    fetchProduct:async (id)=>{
        set({loading:true, error:null});
        try {
            const response = await axios.get(`${BASE_URL}/api/products/${id}`);
            set({currentProduct: response.data.data, error:null,
                 formData: response.data.data ,//pre-fill the form data with the current product details
                 error: null
            });
           
        } catch (error) {
            console.log("Error fetching product:", error);
            set({error: "An error occurred while fetching the product", currentProduct: null});
            toast.error("Something went wrong while fetching the product");
        }
        finally{
            set({loading:false});
        }
       
    },

    updateProduct: async (id) => {
        set({loading:true, error:null});

        try {
            const{formData} =get();
            const response = await axios.put(`${BASE_URL}/api/products/${id}`, formData);
            set({currentProduct: response.data.data, error:null,})
            toast.success("Product updated successfully");
        } catch (error) {
            console.log("Error updating product:", error);
            set({error: "An error occurred while updating the product", currentProduct: null});
            toast.error("Something went wrong while updating the product");

        } finally {
            set({loading:false});   
        }

    }
}));