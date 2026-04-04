'use client'

import React, { useState, useRef, useEffect } from 'react'
import {
    Stage,
    Layer,
    Rect,
    Circle,
    Line,
    Text,
    Arrow,
    Group,
    Image as KonvaImage,
    Transformer,
} from 'react-konva'
import Konva from 'konva'
import { KonvaEventObject } from 'konva/lib/Node'
import {
    MousePointer2,
    Square as SquareIcon,
    Circle as CircleIcon,
    Minus,
    ArrowUpRight,
    Type,
    Trash2,
    Undo,
    Redo,
    ZoomIn,
    ZoomOut,
    Frame as FrameIcon,
    Download,
} from 'lucide-react'

import { Button } from '@/components/ui/button'

// --- Mock Data ---
const MOCK_UI_IMAGES = [
    'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?auto=format&fit=crop&q=80&w=280&h=500',
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=280&h=500',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=280&h=500',
    'https://images.unsplash.com/photo-1607252654015-583ebabc7ebd?auto=format&fit=crop&q=80&w=280&h=500',
    'https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&q=80&w=280&h=500',
]

type ToolType =
    | 'select'
    | 'square'
    | 'circle'
    | 'line'
    | 'arrow'
    | 'text'
    | 'eraser'

interface ShapeData {
    id: string
    frameId: string
    tool: ToolType
    x?: number
    y?: number
    width?: number
    height?: number
    radius?: number
    points?: number[]
    text?: string
    strokeColor: string
}

interface FrameData {
    id: string
    x: number
    y: number
    width: number
    height: number
    imageObj: HTMLImageElement | null
}

const SketchApp = () => {
    // --- Refs (Strictly Typed) ---
    const stageRef = useRef<Konva.Stage>(null)
    const trRef = useRef<Konva.Transformer>(null)

    // --- Window Dimensions State (Fixes React Purity Error) ---
    const [dimensions, setDimensions] = useState({ width: 1000, height: 800 })

    useEffect(() => {
        setDimensions({ width: window.innerWidth, height: window.innerHeight })
        const handleResize = () => {
            setDimensions({
                width: window.innerWidth,
                height: window.innerHeight,
            })
        }
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    // --- State Management ---
    const [tool, setTool] = useState<ToolType>('select')

    // Zoom & Pan State
    const [zoom, setZoom] = useState<number>(1)
    const [stagePos, setStagePos] = useState({ x: 0, y: 0 })

    const [isDrawing, setIsDrawing] = useState<boolean>(false)
    const [activeDrawingFrameId, setActiveDrawingFrameId] = useState<
        string | null
    >(null)
    const [selectedFrameId, setSelectedFrameId] = useState<string | null>(null)

    const [shapes, setShapes] = useState<ShapeData[]>([])
    const [history, setHistory] = useState<ShapeData[][]>([[]])
    const [historyStep, setHistoryStep] = useState<number>(0)

    const [frames, setFrames] = useState<FrameData[]>([
        {
            id: 'frame-1',
            x: 150,
            y: 100,
            width: 280,
            height: 500,
            imageObj: null,
        },
    ])

    // --- Theme Colors ---
    const [themeColors, setThemeColors] = useState({
        primary: '#18181b',
        primaryForeground: '#fafafa',
        foreground: '#09090b',
        mutedForeground: '#71717a',
        background: '#ffffff',
    })

    useEffect(() => {
        const updateColors = () => {
            const isDark = document.documentElement.classList.contains('dark')
            if (isDark) {
                setThemeColors({
                    primary: '#fafafa',
                    primaryForeground: '#18181b',
                    foreground: '#fafafa',
                    mutedForeground: '#a1a1aa',
                    background: '#09090b',
                })
            } else {
                setThemeColors({
                    primary: '#18181b',
                    primaryForeground: '#fafafa',
                    foreground: '#09090b',
                    mutedForeground: '#71717a',
                    background: '#ffffff',
                })
            }
        }
        updateColors()
        const observer = new MutationObserver(updateColors)
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class'],
        })
        return () => observer.disconnect()
    }, [])

    // --- Effects for Transformer ---
    useEffect(() => {
        if (
            selectedFrameId &&
            tool === 'select' &&
            trRef.current &&
            stageRef.current
        ) {
            const node = stageRef.current.findOne(`#${selectedFrameId}`)
            if (node) {
                trRef.current.nodes([node])
                trRef.current.getLayer()?.batchDraw()
            }
        } else if (trRef.current) {
            trRef.current.nodes([])
            trRef.current.getLayer()?.batchDraw()
        }
    }, [selectedFrameId, tool])

    useEffect(() => {
        if (tool !== 'select') setSelectedFrameId(null)
    }, [tool])

    // --- Handlers ---
    const handleZoomButton = (direction: 1 | -1) => {
        const scaleBy = 1.2
        const oldScale = zoom
        const newScale =
            direction > 0
                ? Math.min(oldScale * scaleBy, 5)
                : Math.max(oldScale / scaleBy, 0.1)

        const center = {
            x: dimensions.width / 2,
            y: dimensions.height / 2,
        }

        const mousePointTo = {
            x: (center.x - stagePos.x) / oldScale,
            y: (center.y - stagePos.y) / oldScale,
        }

        setZoom(newScale)
        setStagePos({
            x: center.x - mousePointTo.x * newScale,
            y: center.y - mousePointTo.y * newScale,
        })
    }

    const handleZoomIn = () => handleZoomButton(1)
    const handleZoomOut = () => handleZoomButton(-1)

    const handleWheel = (e: KonvaEventObject<WheelEvent>) => {
        e.evt.preventDefault()

        const scaleBy = 1.1
        const stage = e.target.getStage()
        if (!stage) return

        const oldScale = zoom
        const pointer = stage.getPointerPosition()
        if (!pointer) return

        const mousePointTo = {
            x: (pointer.x - stagePos.x) / oldScale,
            y: (pointer.y - stagePos.y) / oldScale,
        }

        const direction = e.evt.deltaY > 0 ? -1 : 1
        const newScale = direction > 0 ? oldScale * scaleBy : oldScale / scaleBy
        const clampedScale = Math.max(0.1, Math.min(newScale, 5))

        setZoom(clampedScale)
        setStagePos({
            x: pointer.x - mousePointTo.x * clampedScale,
            y: pointer.y - mousePointTo.y * clampedScale,
        })
    }

    const handleUndo = () => {
        if (historyStep > 0) {
            setHistoryStep(historyStep - 1)
            setShapes(history[historyStep - 1])
        }
    }

    const handleRedo = () => {
        if (historyStep < history.length - 1) {
            setHistoryStep(historyStep + 1)
            setShapes(history[historyStep + 1])
        }
    }

    const clearCanvas = () => {
        setShapes([])
        const newHistory = history.slice(0, historyStep + 1)
        setHistory([...newHistory, []])
        setHistoryStep(newHistory.length)
    }

    const addNewFrame = () => {
        const newId = `frame-${Date.now()}`
        setFrames([
            ...frames,
            {
                id: newId,
                x: 150 + frames.length * 20,
                y: 100 + frames.length * 20,
                width: 280,
                height: 500,
                imageObj: null,
            },
        ])
        setTool('select')
        setSelectedFrameId(newId)
    }

    // --- Export / Download Logic ---
    const handleDownload = () => {
        if (!selectedFrameId || !stageRef.current) return

        const exportNode = stageRef.current.findOne(
            `#export-${selectedFrameId}`
        )
        if (!exportNode) return

        const dataURL = exportNode.toDataURL({ pixelRatio: 2 })

        const link = document.createElement('a')
        link.download = `AI-Sketch-${selectedFrameId}.png`
        link.href = dataURL
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }

    // --- Canvas Drawing Logic ---
    const handleMouseDown = (e: KonvaEventObject<MouseEvent | TouchEvent>) => {
        const clickedOnEmpty = e.target === e.target.getStage()
        if (clickedOnEmpty && tool === 'select') setSelectedFrameId(null)

        if (tool === 'select') return

        const pos = e.target.getStage()?.getPointerPosition()
        if (!pos) return

        const adjustedPos = {
            x: (pos.x - stagePos.x) / zoom,
            y: (pos.y - stagePos.y) / zoom,
        }

        const clickedFrame = [...frames]
            .reverse()
            .find(
                (f) =>
                    adjustedPos.x >= f.x &&
                    adjustedPos.x <= f.x + f.width &&
                    adjustedPos.y >= f.y &&
                    adjustedPos.y <= f.y + f.height
            )

        if (!clickedFrame) return

        const relX = adjustedPos.x - clickedFrame.x
        const relY = adjustedPos.y - clickedFrame.y

        setActiveDrawingFrameId(clickedFrame.id)
        setIsDrawing(true)

        const id = `shape-${Date.now()}`
        const newShape: ShapeData = {
            id,
            frameId: clickedFrame.id,
            tool,
            strokeColor: themeColors.foreground,
        }

        if (tool === 'line' || tool === 'eraser') {
            newShape.points = [relX, relY]
        } else if (tool === 'arrow') {
            newShape.points = [relX, relY, relX, relY]
        } else if (tool === 'square') {
            newShape.x = relX
            newShape.y = relY
            newShape.width = 0
            newShape.height = 0
        } else if (tool === 'circle') {
            newShape.x = relX
            newShape.y = relY
            newShape.radius = 0
        } else if (tool === 'text') {
            setIsDrawing(false)
            setActiveDrawingFrameId(null)
            const textInput = window.prompt('Enter text:')
            if (textInput) {
                newShape.text = textInput
                newShape.x = relX
                newShape.y = relY

                const updatedShapes = [...shapes, newShape]
                setShapes(updatedShapes)
                const newHistory = history.slice(0, historyStep + 1)
                setHistory([...newHistory, updatedShapes])
                setHistoryStep(newHistory.length)
            }
            return
        }

        setShapes([...shapes, newShape])
    }

    const handleMouseMove = (e: KonvaEventObject<MouseEvent | TouchEvent>) => {
        if (
            !isDrawing ||
            tool === 'select' ||
            tool === 'text' ||
            !activeDrawingFrameId
        )
            return

        const frame = frames.find((f) => f.id === activeDrawingFrameId)
        if (!frame) return

        const point = e.target.getStage()?.getPointerPosition()
        if (!point) return

        const adjustedPos = {
            x: (point.x - stagePos.x) / zoom,
            y: (point.y - stagePos.y) / zoom,
        }

        const relX = adjustedPos.x - frame.x
        const relY = adjustedPos.y - frame.y

        setShapes((prevShapes) => {
            if (prevShapes.length === 0) return prevShapes
            const lastShape = { ...prevShapes[prevShapes.length - 1] }

            if (lastShape.frameId !== activeDrawingFrameId) return prevShapes

            if (tool === 'line' || tool === 'eraser') {
                lastShape.points = [...(lastShape.points || []), relX, relY]
            } else if (tool === 'arrow') {
                if (lastShape.points) {
                    lastShape.points[2] = relX
                    lastShape.points[3] = relY
                }
            } else if (tool === 'square') {
                lastShape.width = relX - (lastShape.x || 0)
                lastShape.height = relY - (lastShape.y || 0)
            } else if (tool === 'circle') {
                const dx = relX - (lastShape.x || 0)
                const dy = relY - (lastShape.y || 0)
                lastShape.radius = Math.sqrt(dx * dx + dy * dy)
            }

            const newShapes = [...prevShapes]
            newShapes[newShapes.length - 1] = lastShape
            return newShapes
        })
    }

    const handleMouseUp = () => {
        if (!isDrawing) return
        setIsDrawing(false)
        setActiveDrawingFrameId(null)

        const newHistory = history.slice(0, historyStep + 1)
        setHistory([...newHistory, shapes])
        setHistoryStep(newHistory.length)
    }

    // --- Interaction with Frames ---
    const handleGenerateImage = (frameId: string) => {
        const img = new window.Image()
        img.src =
            // eslint-disable-next-line react-hooks/purity
            MOCK_UI_IMAGES[Math.floor(Math.random() * MOCK_UI_IMAGES.length)]
        img.crossOrigin = 'Anonymous'
        img.onload = () => {
            setFrames((prev) =>
                prev.map((f) =>
                    f.id === frameId
                        ? {
                              ...f,
                              imageObj: img,
                              width: img.width,
                              height: img.height,
                          }
                        : f
                )
            )
        }
    }

    const handleFrameDragEnd = (e: KonvaEventObject<DragEvent>, id: string) => {
        setFrames((prev) =>
            prev.map((f) =>
                f.id === id ? { ...f, x: e.target.x(), y: e.target.y() } : f
            )
        )
    }

    const handleFrameTransform = (e: KonvaEventObject<Event>, id: string) => {
        const node = e.target as Konva.Node
        const scaleX = node.scaleX()
        const scaleY = node.scaleY()

        node.scaleX(1)
        node.scaleY(1)

        setFrames((prev) =>
            prev.map((f) => {
                if (f.id === id) {
                    return {
                        ...f,
                        x: node.x(),
                        y: node.y(),
                        width: Math.max(50, f.width * scaleX),
                        height: Math.max(50, f.height * scaleY),
                    }
                }
                return f
            })
        )
    }

    return (
        <div className="relative w-full h-screen overflow-hidden font-sans bg-background text-foreground">
            {/* --- Canvas Area --- */}
            <Stage
                ref={stageRef}
                width={dimensions.width}
                height={dimensions.height}
                x={stagePos.x}
                y={stagePos.y}
                scaleX={zoom}
                scaleY={zoom}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onWheel={handleWheel}
                className={
                    tool === 'select'
                        ? 'cursor-default'
                        : tool === 'text'
                          ? 'cursor-text'
                          : 'cursor-crosshair'
                }
            >
                <Layer>
                    {/* Render All Frames */}
                    {frames.map((frame) => (
                        <Group
                            key={frame.id}
                            id={frame.id}
                            x={frame.x}
                            y={frame.y}
                            draggable={tool === 'select'}
                            onClick={() =>
                                tool === 'select' &&
                                setSelectedFrameId(frame.id)
                            }
                            onTap={() =>
                                tool === 'select' &&
                                setSelectedFrameId(frame.id)
                            }
                            onDragEnd={(e) => handleFrameDragEnd(e, frame.id)}
                            onTransform={(e) =>
                                handleFrameTransform(e, frame.id)
                            }
                        >
                            {/* --- EXPORTABLE CONTENT GROUP --- */}
                            {/* Everything inside this group gets downloaded */}
                            <Group id={`export-${frame.id}`}>
                                {/* Frame Background / Border */}
                                <Rect
                                    width={frame.width}
                                    height={frame.height}
                                    stroke={
                                        selectedFrameId === frame.id
                                            ? themeColors.primary
                                            : themeColors.mutedForeground
                                    }
                                    strokeWidth={
                                        selectedFrameId === frame.id ? 3 : 2
                                    }
                                    dash={
                                        selectedFrameId === frame.id
                                            ? []
                                            : [5, 5]
                                    }
                                    fill={themeColors.background}
                                />

                                {/* CLIPPED CONTENT (Image + Shapes) */}
                                <Group
                                    clipX={0}
                                    clipY={0}
                                    clipWidth={frame.width}
                                    clipHeight={frame.height}
                                >
                                    {frame.imageObj && (
                                        <KonvaImage
                                            image={frame.imageObj}
                                            width={frame.width}
                                            height={frame.height}
                                        />
                                    )}

                                    {shapes
                                        .filter((s) => s.frameId === frame.id)
                                        .map((shape) => {
                                            if (
                                                shape.tool === 'line' ||
                                                shape.tool === 'eraser'
                                            ) {
                                                return (
                                                    <Line
                                                        key={shape.id}
                                                        points={
                                                            shape.points || []
                                                        }
                                                        stroke={
                                                            shape.strokeColor
                                                        }
                                                        strokeWidth={5}
                                                        tension={0.5}
                                                        lineCap="round"
                                                        lineJoin="round"
                                                        globalCompositeOperation={
                                                            shape.tool ===
                                                            'eraser'
                                                                ? 'destination-out'
                                                                : 'source-over'
                                                        }
                                                    />
                                                )
                                            }
                                            if (shape.tool === 'arrow') {
                                                return (
                                                    <Arrow
                                                        key={shape.id}
                                                        points={
                                                            shape.points || []
                                                        }
                                                        stroke={
                                                            shape.strokeColor
                                                        }
                                                        fill={shape.strokeColor}
                                                        strokeWidth={4}
                                                        pointerLength={12}
                                                        pointerWidth={12}
                                                    />
                                                )
                                            }
                                            if (shape.tool === 'square') {
                                                return (
                                                    <Rect
                                                        key={shape.id}
                                                        x={shape.x}
                                                        y={shape.y}
                                                        width={shape.width}
                                                        height={shape.height}
                                                        stroke={
                                                            shape.strokeColor
                                                        }
                                                        strokeWidth={3}
                                                    />
                                                )
                                            }
                                            if (shape.tool === 'circle') {
                                                return (
                                                    <Circle
                                                        key={shape.id}
                                                        x={shape.x}
                                                        y={shape.y}
                                                        radius={shape.radius}
                                                        stroke={
                                                            shape.strokeColor
                                                        }
                                                        strokeWidth={3}
                                                    />
                                                )
                                            }
                                            if (shape.tool === 'text') {
                                                return (
                                                    <Text
                                                        key={shape.id}
                                                        x={shape.x}
                                                        y={shape.y}
                                                        text={shape.text}
                                                        fill={shape.strokeColor}
                                                        fontSize={24}
                                                        fontFamily="Inter, sans-serif"
                                                        fontStyle="bold"
                                                    />
                                                )
                                            }
                                            return null
                                        })}
                                </Group>
                            </Group>
                            {/* --- END EXPORTABLE CONTENT --- */}

                            {/* UI Overlay: Generate Button (Not exported) */}
                            <Group
                                x={frame.width / 2 - 70}
                                y={frame.height + 16}
                                onClick={() => handleGenerateImage(frame.id)}
                                onTap={() => handleGenerateImage(frame.id)}
                                onMouseEnter={(
                                    e: KonvaEventObject<MouseEvent>
                                ) => {
                                    const container = e.target
                                        .getStage()
                                        ?.container()
                                    if (container)
                                        container.style.cursor = 'pointer'
                                }}
                                onMouseLeave={(
                                    e: KonvaEventObject<MouseEvent>
                                ) => {
                                    const container = e.target
                                        .getStage()
                                        ?.container()
                                    if (container)
                                        container.style.cursor =
                                            tool === 'select'
                                                ? 'default'
                                                : 'crosshair'
                                }}
                            >
                                <Rect
                                    width={140}
                                    height={40}
                                    fill="black"
                                    opacity={0.05}
                                    cornerRadius={6}
                                    offsetY={-2}
                                />
                                <Rect
                                    width={140}
                                    height={40}
                                    fill={themeColors.primary}
                                    cornerRadius={6}
                                />
                                <Text
                                    text={
                                        frame.imageObj
                                            ? 'Regenerate ✨'
                                            : 'Generate ✨'
                                    }
                                    fill={themeColors.primaryForeground}
                                    width={140}
                                    height={40}
                                    align="center"
                                    verticalAlign="middle"
                                    fontSize={14}
                                    fontStyle="500"
                                    fontFamily="Inter, sans-serif"
                                />
                            </Group>
                        </Group>
                    ))}

                    {/* Resizing Handles (Transformer) */}
                    {selectedFrameId && tool === 'select' && (
                        <Transformer
                            ref={trRef}
                            rotateEnabled={false}
                            keepRatio={false}
                            anchorStroke={themeColors.primary}
                            anchorFill={themeColors.background}
                            borderStroke={themeColors.primary}
                            boundBoxFunc={(oldBox, newBox) => {
                                if (
                                    Math.abs(newBox.width) < 50 ||
                                    Math.abs(newBox.height) < 50
                                )
                                    return oldBox
                                return newBox
                            }}
                        />
                    )}
                </Layer>
            </Stage>

            {/* --- HTML UI Overlays --- */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-1 bg-card p-1.5 rounded-full shadow-xl border border-border">
                <Button
                    className="rounded-full h-10 w-10"
                    variant={tool === 'select' ? 'secondary' : 'ghost'}
                    size="icon"
                    onClick={() => setTool('select')}
                    title="Select & Move"
                >
                    <MousePointer2 size={18} />
                </Button>

                <div className="w-px h-6 bg-border mx-1" />

                <Button
                    className="rounded-full h-10 w-10"
                    variant="ghost"
                    size="icon"
                    onClick={addNewFrame}
                    title="Add Frame"
                >
                    <FrameIcon size={18} />
                </Button>

                <div className="w-px h-6 bg-border mx-1" />

                <Button
                    className="rounded-full h-10 w-10"
                    variant={tool === 'square' ? 'secondary' : 'ghost'}
                    size="icon"
                    onClick={() => setTool('square')}
                    title="Square"
                >
                    <SquareIcon size={18} />
                </Button>
                <Button
                    className="rounded-full h-10 w-10"
                    variant={tool === 'circle' ? 'secondary' : 'ghost'}
                    size="icon"
                    onClick={() => setTool('circle')}
                    title="Circle"
                >
                    <CircleIcon size={18} />
                </Button>
                <Button
                    className="rounded-full h-10 w-10"
                    variant={tool === 'line' ? 'secondary' : 'ghost'}
                    size="icon"
                    onClick={() => setTool('line')}
                    title="Draw Line"
                >
                    <Minus size={18} />
                </Button>
                <Button
                    className="rounded-full h-10 w-10"
                    variant={tool === 'arrow' ? 'secondary' : 'ghost'}
                    size="icon"
                    onClick={() => setTool('arrow')}
                    title="Arrow"
                >
                    <ArrowUpRight size={18} />
                </Button>
                <Button
                    className="rounded-full h-10 w-10"
                    variant={tool === 'text' ? 'secondary' : 'ghost'}
                    size="icon"
                    onClick={() => setTool('text')}
                    title="Text"
                >
                    <Type size={18} />
                </Button>

                <div className="w-px h-6 bg-border mx-1" />

                {/* Download Selected Frame Button */}
                <Button
                    className={`rounded-full h-10 w-10 transition-colors ${selectedFrameId ? 'text-primary' : 'text-muted-foreground'}`}
                    variant="ghost"
                    size="icon"
                    onClick={handleDownload}
                    disabled={!selectedFrameId}
                    title="Download Selected Frame"
                >
                    <Download size={18} />
                </Button>

                <div className="w-px h-6 bg-border mx-1" />

                <Button
                    className="rounded-full h-10 w-10 text-destructive hover:text-destructive hover:bg-destructive/10"
                    variant="ghost"
                    size="icon"
                    onClick={clearCanvas}
                    title="Clear Canvas"
                >
                    <Trash2 size={18} />
                </Button>
            </div>

            {/* Bottom Left: Undo/Redo */}
            <div className="absolute bottom-6 left-6 flex items-center gap-1 bg-card p-1.5 rounded-full shadow-lg border border-border">
                <Button
                    className="rounded-full h-10 w-10"
                    variant="ghost"
                    size="icon"
                    onClick={handleUndo}
                    disabled={historyStep === 0}
                >
                    <Undo size={18} />
                </Button>
                <Button
                    className="rounded-full h-10 w-10"
                    variant="ghost"
                    size="icon"
                    onClick={handleRedo}
                    disabled={historyStep === history.length - 1}
                >
                    <Redo size={18} />
                </Button>
            </div>

            {/* Bottom Right: Zoom Controls */}
            <div className="absolute bottom-6 right-6 flex items-center gap-1 bg-card p-1.5 rounded-full shadow-lg border border-border">
                <Button
                    className="rounded-full h-10 w-10"
                    variant="ghost"
                    size="icon"
                    onClick={handleZoomOut}
                >
                    <ZoomOut size={18} />
                </Button>
                <span className="w-12 text-center font-medium text-sm text-foreground">
                    {Math.round(zoom * 100)}%
                </span>
                <Button
                    className="rounded-full h-10 w-10"
                    variant="ghost"
                    size="icon"
                    onClick={handleZoomIn}
                >
                    <ZoomIn size={18} />
                </Button>
            </div>
        </div>
    )
}

export default SketchApp
