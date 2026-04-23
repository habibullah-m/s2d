import React from 'react'
import HistoryPull from '@/components/canvas/toolbar/history-pull'
import ZoomBar from '@/components/canvas/toolbar/zoom'
import ToolBarShapes from '@/components/canvas/toolbar/shapes'

const Toolbar = () => {
    return (
        <div className="fixed bottom-0 w-full grid grid-cols-3 z-50 p-5">
            <HistoryPull />
            <ToolBarShapes />
            <ZoomBar />
        </div>
    )
}

export default Toolbar
