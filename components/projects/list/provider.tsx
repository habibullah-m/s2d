'use client'

import React, { useEffect } from 'react'
import { useAppDispatch } from '@/redux/store'
import { fetchProjectsSuccess } from '@/redux/slices/projects'

const ProjectsProvider = ({
    children,
    initialProjects,
}: {
    children: React.ReactNode
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    initialProjects: any
}) => {
    const dispatch = useAppDispatch()

    useEffect(() => {
        // Initialize Redux state with SSR data
        if (initialProjects?._valueJSON) {
            const projectsData = initialProjects._valueJSON
            dispatch(
                fetchProjectsSuccess({
                    projects: projectsData,
                    total: projectsData.length,
                })
            )
        }
    }, [dispatch, initialProjects])

    return <>{children}</>
}

export default ProjectsProvider
