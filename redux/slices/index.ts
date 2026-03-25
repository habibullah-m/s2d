import { Reducer } from '@reduxjs/toolkit'
import profile from './profile'
import projects from '@/redux/slices/projects'
import shapes from '@/redux/slices/shapes'
import viewport from '@/redux/slices/viewport'

export const slices: Record<string, Reducer> = {
    profile,
    projects,
    shapes,
    viewport,
}
