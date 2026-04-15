import React from 'react'
import { TabsContent } from '@/components/ui/tabs'
import {
    MoodBoardImagesQuery,
    StyleGuideQuery,
} from '@/components/convex/query.config'
import { StyleGuide } from '@/redux/api/style-guide'
import { MoodBoardImage } from '@/hooks/use-styles'
import { Palette, Text } from 'lucide-react'
import { ThemeContent } from '@/components/style/theme'
import { mockStyleGuide } from '@/app/(protected)/dashboard/[session]/(workspace)/style-guide/mockData'
import StyleGuideTypography from '@/components/style/typography'

const Page = async ({
    searchParams,
}: {
    searchParams: Promise<{
        project: string
    }>
}) => {
    const projectId = (await searchParams).project
    const existingStyleGuide = await StyleGuideQuery(projectId)
    const guide = existingStyleGuide.styleGuide
        ?._valueJSON as unknown as StyleGuide

    const colorGuide = guide?.colorSections || []
    const typographyGuide = guide?.typographySections || []

    const existingMoodBoardImages = await MoodBoardImagesQuery(projectId)
    const guideImages = existingMoodBoardImages.images
        ._valueJSON as unknown as MoodBoardImage[]

    return (
        <div>
            <TabsContent value="colours" className="space-y-8">
                {!guideImages.length ? (
                    <div className="space-y-8">
                        <div className="text-center py-20">
                            <div className="w-16 h-16 mx-auto mb-4 rounded-lg bg-muted flex items-center justify-center">
                                <Palette className="w-8 h-8 text-muted-foreground" />
                            </div>
                            <h3 className="text-lg font-medium text-foreground mb-2">
                                No colors generated yet
                            </h3>
                            <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">
                                Upload images to your mood board and generate an
                                AI-powered style guide with colors and
                                typography.
                            </p>
                        </div>
                    </div>
                ) : (
                    <ThemeContent colorGuide={mockStyleGuide.colorSections} />
                )}
            </TabsContent>
            <TabsContent value="typography" className="space-y-8">
                <div className="space-y-8">
                    <div className="text-center py-20">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-lg bg-muted flex items-center justify-center">
                            <Text className="w-8 h-8 text-muted-foreground" />
                        </div>
                        <h3 className="text-lg font-medium text-foreground mb-2">
                            No typography generated yet
                        </h3>
                        <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">
                            Upload images to your mood board and generate an
                            AI-powered style guide with colors and typography.
                        </p>
                    </div>
                </div>
                <StyleGuideTypography />
            </TabsContent>
        </div>
    )
}

export default Page
