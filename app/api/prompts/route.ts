import { connectionDB } from "@/Lib/db";
import Prompt from "@/Models/prompt";
import { NextRequest,NextResponse } from "next/server";

export async function GET(request:NextRequest){
    try{
        await connectionDB()
        const allPrompts = await Prompt.find()
        console.log(allPrompts);
        return NextResponse.json({message:"all data fetched....",allPrompts})
    }
    catch(err){
        return NextResponse.json({message:'error while getting all prompts',err})
    }
}

export async function POST(request:NextRequest){
    try{
        await connectionDB()
        const reqBody=await request.json()
        const addPrompt=await Prompt.create(reqBody)
        console.log(addPrompt);
        return NextResponse.json({message:'prompt added ......!',addPrompt},{status:200})
    }
    catch(err){
        return NextResponse.json({message:'error while prompt add'+err},{status:500})
    }
}

