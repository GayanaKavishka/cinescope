"use server"

import { error } from "console";
import { MovieActionRespones } from "@/action/type";
import { db } from "@/db";
import { success } from "better-auth";


export async function getMovies() {
    try{
        const respones = await fetch(`${process.env.API_BASE_URL}/v1/movies?limit=18`,{
            method:"GET",
            headers: {
                "Content-Type": "application/json"
            },
            next: {revalidate:60}
        });

        if(!respones.ok){
            throw new Error(`HTTP Error status: ${respones.status}`);
        }
        const { movies }: MovieActionRespones = await respones.json();
        return movies;
    }catch(error){
        console.log("Error fetching movies:",error);
        return []
    }
}

export async function searchMovie() {
    try{
        const movies = await db.collection("movies").find().limit(50).toArray();

        if(movies && movies.length >0){
            return{
                success: true,
                message: `Found ${movies.length} movies from database query`,
                data: movies
            }
        }else{
            return{
                success: false,
                message: "No movies found for search query",
                data: [],
            }
        }
       
    }catch(error){
        console.log("Error searching movies:",error);
        return{
            success: false,
            message: " An error occure while searching movies ",
            data: [],
        }
    }
}