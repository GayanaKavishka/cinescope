export default function DashboardLoading() {
    return(
        <div className="flex flex-col gap-6">
            <h1 className="text-2xl font-bold tracking-tight">Loading...</h1>
            <p className="text-muted-foreground">
                Please wait while we load your dashboard.
            </p>
        </div>
    )
}