import React from 'react'
import Navbar from '@/components/navbar'

const Layout = async ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="grid grid-cols-1">
            <Navbar />
            {children}
        </div>
    )
}

export default Layout
