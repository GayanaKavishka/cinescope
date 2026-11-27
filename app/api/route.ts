import { NextResponse } from "next/server";

export async function GET() {
    return NextResponse.json({message:"Hello from the API rout", succsess:true, createdAt: new Date().toISOString()});
}