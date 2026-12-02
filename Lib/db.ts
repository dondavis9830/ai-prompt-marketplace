import mongoose from "mongoose";

export async function connectionDB(){
    try{
        if(mongoose.connection.readyState===1){
            return
        }
        await mongoose.connect(process.env.connectionString!)
        console.log('MongoDB Connection established......!');  
    }
    catch(err){
        console.log('mongoDB Connection error....!',err);
        throw err
    }
}