import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { PencilLine, Wand2, Image } from 'lucide-react' // Swapped Layers for Image
import { ReactNode } from 'react'

export default function Features() {
    return (
        <section
            id="features"
            className="bg-zinc-50 py-16 md:py-32 dark:bg-transparent"
        >
            <div className="@container mx-auto max-w-5xl px-6">
                <div className="text-center">
                    <h2 className="text-balance text-4xl font-semibold lg:text-5xl tracking-tight">
                        From napkin sketch to high-fidelity UI
                    </h2>
                    <p className="mt-4 text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                        Stop spending hours pushing pixels. Our AI interprets
                        your creative intent and handles the heavy lifting of
                        layout, spacing, and styling.
                    </p>
                </div>

                <div className="@min-4xl:max-w-full @min-4xl:grid-cols-3 mx-auto mt-8 grid max-w-sm gap-6 *:text-center md:mt-16">
                    {/* Feature 1: The Input */}
                    <Card className="group shadow-zinc-950/5">
                        <CardHeader className="pb-3">
                            <CardDecorator>
                                <PencilLine
                                    className="size-6 text-indigo-500"
                                    aria-hidden
                                />
                            </CardDecorator>
                            <h3 className="mt-6 font-medium">
                                Visual Recognition
                            </h3>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                Upload a photo of your hand-drawn wireframe. Our
                                computer vision identifies buttons, inputs, and
                                layouts with 99% accuracy.
                            </p>
                        </CardContent>
                    </Card>

                    {/* Feature 2: The Logic */}
                    <Card className="group shadow-zinc-950/5">
                        <CardHeader className="pb-3">
                            <CardDecorator>
                                <Wand2
                                    className="size-6 text-purple-500"
                                    aria-hidden
                                />
                            </CardDecorator>
                            <h3 className="mt-6 font-medium">Smart Styling</h3>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                Apply design systems instantly. The AI
                                automatically matches your brand colors,
                                typography, and border radius to the sketch.
                            </p>
                        </CardContent>
                    </Card>

                    {/* Feature 3: The Updated Output */}
                    <Card className="group shadow-zinc-950/5">
                        <CardHeader className="pb-3">
                            <CardDecorator>
                                <Image
                                    className="size-6 text-rose-500"
                                    aria-hidden
                                />
                            </CardDecorator>
                            <h3 className="mt-6 font-medium">
                                High Quality Image Export
                            </h3>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                Generate pixel-perfect assets in 4K resolution.
                                Export as PNG, JPG, or SVG to drop directly into
                                your presentations or Figma.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    )
}

const CardDecorator = ({ children }: { children: ReactNode }) => (
    <div className="mask-radial-from-40% mask-radial-to-60% relative mx-auto size-36 duration-200 [--color-border:color-mix(in_oklab,var(--color-zinc-950)10%,transparent)] group-hover:[--color-border:color-mix(in_oklab,var(--color-zinc-950)20%,transparent)] dark:[--color-border:color-mix(in_oklab,var(--color-white)15%,transparent)] dark:group-hover:[--color-border:color-mix(in_oklab,var(--color-white)20%,transparent)]">
        <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:24px_24px] dark:opacity-50"
        />

        <div className="bg-background absolute inset-0 m-auto flex size-12 items-center justify-center border-l border-t shadow-sm">
            {children}
        </div>
    </div>
)
