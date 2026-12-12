"use client";

export default function ErrorPage(){
    return(
        <div className="flex flex-col gap-6">
            <h1 className="text-2xl font-bold tracking-tight">Error</h1>
            <p className="text-muted-foreground">
                An error occurred while loading the dashboard. Please try again later.
            </p>
        </div>
    )
}