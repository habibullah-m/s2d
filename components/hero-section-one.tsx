import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { HeroHeader } from './header'
import { ChevronRight, CirclePlay, Sparkles } from 'lucide-react'
import Image from 'next/image'

export default function HeroSection() {
    return (
        <>
            <HeroHeader />
            <main className="overflow-hidden">
                <section className="bg-linear-to-b to-muted from-background">
                    <div className="relative py-24 md:py-36">
                        <div className="relative z-10 mx-auto w-full max-w-5xl px-6">
                            <div className="md:w-3/5">
                                <div>
                                    {/* Badge stays neutral to match your theme */}
                                    <div className="mb-6 flex items-center gap-2 w-fit rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-900 ring-1 ring-inset ring-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-700">
                                        <Sparkles className="size-3.5" />
                                        <span>New: AI-to-4K Export</span>
                                    </div>

                                    <h1 className="max-w-md text-balance text-5xl font-semibold tracking-tight md:text-7xl">
                                        Sketch. Scan. Design.
                                    </h1>
                                    <p className="text-muted-foreground my-8 max-w-lg text-balance text-xl leading-relaxed">
                                        Turn your hand-drawn wireframes into
                                        high-fidelity UI mockups in seconds. The
                                        bridge between your notepad and your
                                        next big idea.
                                    </p>

                                    <div className="flex flex-wrap items-center gap-4">
                                        <Button
                                            asChild
                                            size="lg"
                                            className="h-12 px-6 text-base"
                                        >
                                            <Link
                                                href="/auth/sign-in"
                                                className="flex items-center gap-2"
                                            >
                                                <span>
                                                    Start Designing for Free
                                                </span>
                                                <ChevronRight className="size-4 opacity-50" />
                                            </Link>
                                        </Button>

                                        <Button
                                            asChild
                                            size="lg"
                                            variant="outline"
                                            className="h-12 px-6 text-base"
                                        >
                                            <Link
                                                href="#demo"
                                                className="flex items-center gap-2"
                                            >
                                                <CirclePlay className="size-5 fill-primary/10" />
                                                <span>Watch demo</span>
                                            </Link>
                                        </Button>
                                    </div>
                                </div>

                                <div className="mt-12">
                                    <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground/60">
                                        The figma killer
                                    </p>
                                    <div className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-6 grayscale opacity-50">
                                        {/* Placeholders for your SVGs */}
                                        <div className="text-xl font-bold italic">
                                            FIGMA
                                        </div>
                                        <div className="text-xl font-bold tracking-tighter">
                                            CANVA
                                        </div>
                                        <div className="text-xl font-bold">
                                            ADOBE
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* The Perspective Image Wrapper */}
                        <div className="perspective-near mt-24 translate-x-12 md:absolute md:-right-24 md:bottom-16 md:left-2/3 md:top-32 md:mt-0 md:translate-x-0">
                            <div className="before:border-foreground/5 before:bg-foreground/5 relative h-full before:absolute before:-inset-x-4 before:bottom-7 before:top-0 before:skew-x-6 before:rounded-[calc(var(--radius)+1rem)] before:border">
                                <div className="bg-background rounded-(--radius) shadow-foreground/10 ring-foreground/5 relative h-full -translate-y-12 skew-x-6 overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-md ring-1">
                                    <Image
                                        src="/hero-bg.png"
                                        alt="Sketch to Design Workspace"
                                        width="1440"
                                        height="921"
                                        className="object-top-left size-full object-cover"
                                        priority
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}
