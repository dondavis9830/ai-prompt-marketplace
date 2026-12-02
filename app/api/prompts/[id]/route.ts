import { connectionDB } from "@/Lib/db";
import Prompt from "@/Models/prompt";
import { NextRequest,NextResponse } from "next/server";

export async function GET(request:NextRequest,{params}:{params:Promise<{id:String}>}){

    try{
        await connectionDB()
        const {id}=await params
        console.log(id);
        const getAPrompt = await Prompt.findById(id)
        console.log(getAPrompt);
        return NextResponse.json({message:"Prompt data fetched....",getAPrompt})
    }
    catch(err){
        return NextResponse.json({message:'error while fetch prompts',err},{status:500})
    }
}

export async function DELETE(request:NextRequest,{params}:{params:Promise<{id:String}>}){

    try{
        await connectionDB()
        const {id}=await params
        console.log(id);
        const deleteAPrompt = await Prompt.findOneAndDelete(id)
        console.log(deleteAPrompt);
        return NextResponse.json({message:"Prompt deleted....",deleteAPrompt})
    }
    catch(err){
        return NextResponse.json({message:'error while fetch prompts'+err},{status:500})
    }
}

export async function PUT(request:NextRequest,{params}:{params:Promise<{id:String}>}){
    try{
        await connectionDB()
        const {id}=await params
        console.log(id);
        const reqBody=await request.json()
        const updateAPrompt = await Prompt.findByIdAndUpdate(id,reqBody,{new:true})
        console.log(updateAPrompt);
        return NextResponse.json({message:"Prompt data updated....",updateAPrompt},{status:201})
    }
    catch(err){
        return NextResponse.json({message:'error while update prompts'+err},{status:501})
    }
}

export async function PATCH(request:NextRequest,{params}:{params:Promise<{id:String}>}){
    try{
        await connectionDB()
        const {id}=await params
        console.log(id);
        const reqBody=await request.json()
        const addFavouriteAPrompt = await Prompt.findByIdAndUpdate(id,{favorite:reqBody.favorite},{new:true})
        console.log(addFavouriteAPrompt);
        return NextResponse.json({message:"Prompt updated....",addFavouriteAPrompt},{status:201})
    }
    catch(err){
        return NextResponse.json({message:'error while update prompts'+err},{status:501})
    }
}

