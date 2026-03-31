import { AlertCircle } from 'lucide-react'

interface OfflineBannerProps {
    message: string
}

export function OfflineBanner({ message }: OfflineBannerProps) {
    return (
        <div className="bg-destructive text-destructive-foreground sticky top-0 z-50 flex w-full items-center justify-center gap-2 px-4 py-3 text-sm font-medium shadow-md">
            <AlertCircle className="h-4 w-4" />
            <p>{message}</p>
        </div>
    )
}
