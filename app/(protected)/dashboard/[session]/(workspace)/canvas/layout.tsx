import React from 'react'
import Toolbar from '@/components/canvas/toolbar'

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="w-full h-screen">
            {children}
            <Toolbar />
        </div>
    )
}

export default Layout
