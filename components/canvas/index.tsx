'use client'
import React from 'react'
import { useInfiniteCanvas } from '@/hooks/use-canvas'
import TextSidebar from '@/components/canvas/text-sidebar'
import { cn } from '@/lib/utils'
import ShapeRenderer from '@/components/canvas/shapes'
import { RectanglePreview } from '@/components/canvas/shapes/rectangle/preview'
import { FramePreview } from '@/components/canvas/shapes/frame/preview'
import { ElipsePreview } from '@/components/canvas/shapes/elipse/preview'
import { ArrowPreview } from '@/components/canvas/shapes/arrow/preview'
import { LinePreview } from '@/components/canvas/shapes/line/preview'
import { FreeDrawStrokePreview } from '@/components/canvas/shapes/stroke/preview'
import { SelectionOverlay } from '@/components/canvas/shapes/selection'

const InfiniteCanvas = () => {
    const {
        viewport,
        shapes,
        currentTool,
        selectedShapes,

        onPointerDown,
        onPointerMove,
        onPointerUp,
        onPointerCancel,
        attachCanvasRef,
        getDraftShape,
        getFreeDrawPoints,
        isSidebarOpen,
        hasSelectedText,
    } = useInfiniteCanvas()

    const draftShape = getDraftShape()
    const freeDrawPoints = getFreeDrawPoints()
    return (
        <>
            <TextSidebar isOpen={isSidebarOpen && hasSelectedText} />
            {/*    Inspiration*/}
            {/*    Chat window*/}

            <div
                ref={attachCanvasRef}
                role="application"
                aria-label="Infinite drawing Canvas"
                className={cn(
                    'relative w-full h-full overflow-hidden select-none z-0',
                    {
                        'cursor-grabbing': viewport.mode === 'panning',
                        'cursor-grab': viewport.mode === 'shiftPanning',
                        'cursor-crosshair':
                            currentTool !== 'select' &&
                            viewport.mode === 'idle',
                        'cursor-default':
                            currentTool === 'select' &&
                            viewport.mode === 'idle',
                    }
                )}
                style={{ touchAction: 'none' }}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerCancel}
                onContextMenu={(e) => e.preventDefault()}
                draggable={false}
            >
                <div
                    className="absolute origin-top-left pointer-events-none z-10"
                    style={{
                        transform: `translate3d(${viewport.translate.x}px, ${viewport.translate.y}px, 0) scale(${viewport.scale})`,
                        transformOrigin: '0 0',
                        willChange: 'transform',
                    }}
                >
                    {shapes.map((shape) => (
                        <ShapeRenderer
                            key={shape.id}
                            shape={shape}
                            // toggleInspiration={toggleInspiration}
                            // toggleChat={toggleChat}
                            // generateWorkflow={generateWorkflow}
                            // exportDesign={exportDesign}
                        />
                    ))}

                    {shapes.map((shape) => (
                        <SelectionOverlay
                            key={`selection-${shape.id}`}
                            shape={shape}
                            isSelected={!!selectedShapes[shape.id]}
                        />
                    ))}

                    {draftShape && draftShape.type === 'frame' && (
                        <FramePreview
                            startWorld={draftShape.startWorld}
                            currentWorld={draftShape.currentWorld}
                        />
                    )}

                    {draftShape && draftShape.type === 'rect' && (
                        <RectanglePreview
                            startWorld={draftShape.startWorld}
                            currentWorld={draftShape.currentWorld}
                        />
                    )}

                    {draftShape && draftShape.type === 'ellipse' && (
                        <ElipsePreview
                            startWorld={draftShape.startWorld}
                            currentWorld={draftShape.currentWorld}
                        />
                    )}

                    {draftShape && draftShape.type === 'arrow' && (
                        <ArrowPreview
                            startWorld={draftShape.startWorld}
                            currentWorld={draftShape.currentWorld}
                        />
                    )}

                    {draftShape && draftShape.type === 'line' && (
                        <LinePreview
                            startWorld={draftShape.startWorld}
                            currentWorld={draftShape.currentWorld}
                        />
                    )}

                    {currentTool === 'freedraw' &&
                        freeDrawPoints.length > 1 && (
                            <FreeDrawStrokePreview points={freeDrawPoints} />
                        )}
                </div>
            </div>
        </>
    )
}

export default InfiniteCanvas
