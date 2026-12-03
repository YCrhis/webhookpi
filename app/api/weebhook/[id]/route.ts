import { NextResponse } from "next/server";

interface Params{
    id:Promise<{id:string}>;
}

export async function POST(req:Request, params: Params){
    try{
        return NextResponse.json({success: true})
    }catch(error){
        console.log(error)
    }
}