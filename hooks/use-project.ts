import { useAppDispatch, useAppSelector } from '@/redux/store'
import {
    addProject,
    createProjectFailure,
    createProjectStart,
    createProjectSuccess,
} from '@/redux/slices/projects'
import { toast } from 'sonner'
import { api } from '@/convex/_generated/api'
import { Id } from '@/convex/_generated/dataModel'
import { fetchMutation } from 'convex/nextjs'

// const generateGradientThumbnail = () => {
//     const gradients = [
//         'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//         'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
//         'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
//         'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
//         'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
//         'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
//         'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
//         'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
//     ]
//
//     const randomGradient =
//         gradients[Math.floor(Math.random() * gradients.length)]
//     const svgContent = `
//     <svg width="300" height="200" xmlns="http://www.w3.org/2000/svg">
//         <defs>
//             <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
//                 <stop offset="0%" style="stop-color:${randomGradient.match(/#[a-fA-F0-9]{6}/g)?.[0] || '#667eea'}" />
//                 <stop offset="100%" style="stop-color:${randomGradient.match(/#[a-fA-F0-9] {6}/g)?.[1] || '#764ba2'}" />
//             </linearGradient>
//         </defs>
//         <rect height="100%" width="100%" fill="url(#grad)" />
//         <circle cx="150" cy="100" r="30" fill="white" opacity="0.8"/>
//         <path d="M140 90 L160 90 L160 110 L140 110 Z" fill="white" opacity="0.6"/>
//     </svg>`
//
//     return `data:image/svg+xml;base64,${btoa(svgContent)}`
// }

const generateGradientThumbnail = () => {
    // Curated combinations pulled from your light and dark theme oklch variables
    const colorPairs = [
        // Warm & Vibrant (Light Theme Mixes)
        {
            start: 'oklch(0.5553 0.1455 48.9975)',
            end: 'oklch(0.5538 0.1207 66.4416)',
        }, // Primary -> Chart-3
        {
            start: 'oklch(0.4437 0.1613 26.8994)',
            end: 'oklch(0.5553 0.1455 48.9975)',
        }, // Destructive -> Primary
        {
            start: 'oklch(0.6806 0.1423 75.8340)',
            end: 'oklch(0.5534 0.0116 58.0708)',
        }, // Chart-5 -> Chart-2

        // Cool & Deep (Dark Theme Mixes)
        {
            start: 'oklch(0.6847 0.1479 237.3225)',
            end: 'oklch(0.3598 0.0497 229.3202)',
        }, // Dark Chart-2 -> Dark Accent
        {
            start: 'oklch(0.3598 0.0497 229.3202)',
            end: 'oklch(0.2685 0.0063 34.2976)',
        }, // Dark Accent -> Dark Card
        {
            start: 'oklch(0.7049 0.1867 47.6044)',
            end: 'oklch(0.6847 0.1479 237.3225)',
        }, // Dark Primary -> Dark Chart-2 (Orange to Blue!)

        // High Contrast & Bold
        {
            start: 'oklch(0.7952 0.1617 86.0468)',
            end: 'oklch(0.7049 0.1867 47.6044)',
        }, // Dark Chart-3 -> Dark Primary
        {
            start: 'oklch(0.9363 0.0218 83.2637)',
            end: 'oklch(0.5553 0.1455 48.9975)',
        }, // Light Muted -> Primary
        {
            start: 'oklch(0.2161 0.0061 56.0434)',
            end: 'oklch(0.6847 0.1479 237.3225)',
        }, // Dark Background -> Dark Chart-2

        // Soft & Subtle
        {
            start: 'oklch(0.9686 0.0091 78.2818)',
            end: 'oklch(0.8276 0.0752 74.4400)',
        }, // Light Card -> Secondary
        {
            start: 'oklch(0.8866 0.0404 89.6994)',
            end: 'oklch(0.9363 0.0218 83.2637)',
        }, // Border -> Light Muted
        {
            start: 'oklch(0.2330 0.0073 67.4563)',
            end: 'oklch(0.2685 0.0063 34.2976)',
        }, // Dark Muted -> Dark Card
    ]

    // Randomize the gradient direction/angle
    const angles = [
        { x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, // Top-Left to Bottom-Right
        { x1: '100%', y1: '0%', x2: '0%', y2: '100%' }, // Top-Right to Bottom-Left
        { x1: '0%', y1: '100%', x2: '100%', y2: '0%' }, // Bottom-Left to Top-Right
        { x1: '0%', y1: '50%', x2: '100%', y2: '50%' }, // Horizontal (Left to Right)
        { x1: '50%', y1: '0%', x2: '50%', y2: '100%' }, // Vertical (Top to Bottom)
    ]

    const randomPair = colorPairs[Math.floor(Math.random() * colorPairs.length)]
    const randomAngle = angles[Math.floor(Math.random() * angles.length)]

    const svgContent = `
    <svg width="300" height="200" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="grad" x1="${randomAngle.x1}" y1="${randomAngle.y1}" x2="${randomAngle.x2}" y2="${randomAngle.y2}">
                <stop offset="0%" style="stop-color:${randomPair.start}" />
                <stop offset="100%" style="stop-color:${randomPair.end}" />
            </linearGradient>
        </defs>
        <rect height="100%" width="100%" fill="url(#grad)" />
        <circle cx="150" cy="100" r="30" fill="white" opacity="0.8"/>
        <path d="M140 90 L160 90 L160 110 L140 110 Z" fill="white" opacity="0.6"/>
    </svg>`

    return `data:image/svg+xml;base64,${btoa(svgContent)}`
}

export const useProjectCreation = () => {
    const dispatch = useAppDispatch()
    const user = useAppSelector((state) => state.profile)
    const projectsState = useAppSelector((state) => state.projects)
    const shapesState = useAppSelector((state) => state.shapes)

    const createProject = async (name?: string) => {
        if (!user?.id) {
            toast.error('Please sign in to create projects')
            return
        }
        dispatch(createProjectStart())
        try {
            const thumbnail = generateGradientThumbnail()
            const result = await fetchMutation(api.projects.createProject, {
                userId: user.id as Id<'users'>,
                name: name || undefined,
                sketchesData: {
                    shapes: shapesState.shapes,
                    tool: shapesState.tool,
                    selected: shapesState.selected,
                    frameCounter: shapesState.frameCounter,
                },
                thumbnail,
            })
            dispatch(
                addProject({
                    _id: result.projectId,
                    name: result.name,
                    projectNumber: result.projectNumber,
                    thumbnail,
                    lastModified: Date.now(),
                    createdAt: Date.now(),
                    isPublic: false,
                })
            )

            dispatch(createProjectSuccess())
            toast.success('Project created successfully!')
        } catch (error) {
            dispatch(createProjectFailure('Failed to create project'))
            toast.error('Failed to create project')
        }
    }

    return {
        createProject,
        isCreating: projectsState.isCreating,
        projects: projectsState.projects,
        projectsTotal: projectsState.total,
        canCreate: !!user?.id,
    }
}
