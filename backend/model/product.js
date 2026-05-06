import mongoose from "mongoose";


const schema = mongoose.Schema({
    name:{
        type:String
    },
    description:{
         type:String
    },
    price:{
        type:Number
    }
})


const Product = mongoose.model('Product',schema)

export default Product