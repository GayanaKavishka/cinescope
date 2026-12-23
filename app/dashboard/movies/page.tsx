import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import MovieSelecters from "./selecters";
import Table from "./movie-data"

export default function DashboardMoviesPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8">
      <div className="flex items-center justify-between ">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Movies</h2>
          <p className="text-muted-foreground">
            Manage your movie collections and track of your favorite films.
          </p>
        </div>
        <Button size="lg" className="rounded-md cursor-pointer"><PlusIcon className="mr-2 size-4"/>Add Movie</Button>
      </div>
      <MovieSelecters/>
      <Table/>
    </div>
  );
}
