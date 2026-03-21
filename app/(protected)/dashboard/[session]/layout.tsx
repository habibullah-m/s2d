import React from 'react'
import { SubscriptionEntitlementQuery } from '@/components/convex/query.config'
import { redirect } from 'next/navigation'
import { combinedSlug } from '@/lib/utils'
import Navbar from '@/components/navbar'

const Layout = async ({ children }: { children: React.ReactNode }) => {
    const { entitlement, profileName } = await SubscriptionEntitlementQuery()
    // if (!entitlement._valueJSON) {
    //     // TODO: remove hardcoded part
    //     // redirect(`/billing/${combinedSlug(profileName!)}`)
    //     redirect(`/dashboard/${combinedSlug(profileName!)}`)
    // }
    return (
        <div className="grid grid-cols-1">
            <Navbar />
            {children}
        </div>
    )
}

export default Layout
