import { SubscriptionEntitlementQuery } from '@/components/convex/query.config'
import { redirect } from 'next/navigation'
import { combinedSlug } from '@/lib/utils'

const Page = async () => {
    // Create a loading page for the dashboard page
    const { entitlement, profileName } = await SubscriptionEntitlementQuery()
    if (!entitlement._valueJSON) {
        // redirect(`/billing/${combinedSlug(profileName!)}`)
        redirect(`/dashboard/${combinedSlug(profileName!)}`)
    }
    redirect(`/dashboard/${combinedSlug(profileName!)}`)
}

export default Page
