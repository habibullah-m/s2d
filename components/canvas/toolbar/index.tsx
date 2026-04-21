import React from 'react'
import HistoryPull from '@/components/canvas/toolbar/history-pull'

const Toolbar = () => {
    return (
        <div className="fixed bottom-0 w-full grid grid-cols-3 z-50 p-5">
            <HistoryPull />
        </div>
    )
}

export default Toolbar
