import React from 'react'
import { Shape } from '@/redux/slices/shapes'
import { Arrow } from '@/components/canvas/shapes/arrow'
import { Frame } from '@/components/canvas/shapes/frame'
import { Rectangle } from '@/components/canvas/shapes/rectangle'
import { Elipse } from '@/components/canvas/shapes/elipse'
import { Stroke } from '@/components/canvas/shapes/stroke'
import { Line } from '@/components/canvas/shapes/line'
import { Text } from '@/components/canvas/shapes/text'

const ShapeRenderer = ({
    shape,
    toggleInspiration,
    toggleChat,
    generateWorkflow,
    exportDesign,
}: {
    shape: Shape
    toggleInspiration?: () => void
    toggleChat?: (generatedUIId: string) => void
    generateWorkflow?: (generatedUIId: string) => void
    exportDesign?: (generatedUIId: string, element: HTMLElement | null) => void
}) => {
    switch (shape.type) {
        case 'frame':
            return <Frame shape={shape} toggleInspiration={toggleInspiration} />
        case 'rect':
            return <Rectangle shape={shape} />
        case 'ellipse':
            return <Elipse shape={shape} />
        case 'freedraw':
            return <Stroke shape={shape} />
        case 'arrow':
            return <Arrow shape={shape} />
        case 'line':
            return <Line shape={shape} />
        case 'text':
            return <Text shape={shape} />
    }
}

export default ShapeRenderer
