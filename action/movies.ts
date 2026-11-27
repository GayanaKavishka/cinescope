"use server"

import { error } from "console";
import { MovieActionRespones } from "@/action/type";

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