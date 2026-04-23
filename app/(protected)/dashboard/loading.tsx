import { Spinner } from '@/components/ui/spinner'

const Loading = () => {
    return (
        // fixed inset-0 makes it cover the entire screen, z-50 keeps it on top
        // bg-black/80 and backdrop-blur-sm create a nice glass effect over the app behind it
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center w-full h-screen gap-4 bg-black/80 backdrop-blur-sm">
            <Spinner className="w-8 h-8  animate-spin" />

            <div className="flex flex-col items-center gap-1.5 text-center">
                <p className="text-lg font-semibold text-white/90 tracking-tight">
                    Loading dashboard
                </p>
                <span className="text-sm text-white/50">
                    Preparing your workspace...
                </span>
            </div>
        </div>
    )
}

export default Loading
