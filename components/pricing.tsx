import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { Check } from 'lucide-react'

export default function Pricing() {
    return (
        <section id="pricing" className="py-16 md:py-32">
            <div className="mx-auto max-w-6xl px-6">
                <div className="mx-auto max-w-2xl space-y-6 text-center">
                    <h2 className="text-center text-4xl font-semibold lg:text-5xl tracking-tight">
                        Pricing that scales with your creativity
                    </h2>
                    <p className="text-zinc-600 dark:text-zinc-400">
                        From solo designers to fast-growing agencies. Choose the
                        plan that fits your workflow and start turning sketches
                        into UI today.
                    </p>
                </div>

                <div className="mt-8 grid gap-6 md:mt-20 md:grid-cols-3">
                    {/* Free Plan */}
                    <Card className="flex flex-col border-zinc-200 dark:border-zinc-800">
                        <CardHeader>
                            <CardTitle className="font-medium text-zinc-500">
                                Free
                            </CardTitle>
                            <span className="my-3 block text-4xl font-bold">
                                ₦0
                            </span>
                            <CardDescription className="text-sm">
                                Perfect for trying out the AI
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <hr className="border-dashed" />
                            <ul className="list-outside space-y-3 text-sm">
                                {[
                                    '3 sketch conversions per month',
                                    'Standard resolution export (72dpi)',
                                    'Access to 5 basic UI themes',
                                    'Community support',
                                ].map((item, index) => (
                                    <li
                                        key={index}
                                        className="flex items-start gap-2"
                                    >
                                        <Check className="size-4 mt-0.5 text-zinc-500" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>

                        <CardFooter className="mt-auto">
                            <Button
                                asChild
                                variant="outline"
                                className="w-full"
                            >
                                <Link href="/signup">Get Started</Link>
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Pro Plan - Popular */}
                    <Card className="relative flex flex-col border-purple-500/50 shadow-lg shadow-purple-500/10">
                        <span className="absolute inset-x-0 -top-3 mx-auto flex h-6 w-fit items-center rounded-full bg-linear-to-r from-purple-600 to-indigo-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white ring-1 ring-white/20">
                            Most Popular
                        </span>

                        <CardHeader>
                            <CardTitle className="font-medium text-purple-600 dark:text-purple-400">
                                Pro
                            </CardTitle>
                            <span className="my-3 block text-4xl font-bold">
                                ₦28,500{' '}
                                <span className="text-sm font-normal text-zinc-500">
                                    / mo
                                </span>
                            </span>
                            <CardDescription className="text-sm">
                                For professional UI designers
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <hr className="border-dashed" />
                            <ul className="list-outside space-y-3 text-sm">
                                {[
                                    'Unlimited sketch conversions',
                                    'High-fidelity 4K exports',
                                    'SVG & PNG format support',
                                    'Custom brand design systems',
                                    'Priority AI processing',
                                    'Premium email support',
                                ].map((item, index) => (
                                    <li
                                        key={index}
                                        className="flex items-start gap-2"
                                    >
                                        <Check className="size-4 mt-0.5 text-purple-500" />
                                        <span className="font-medium">
                                            {item}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>

                        <CardFooter className="mt-auto">
                            <Button
                                asChild
                                className="w-full bg-purple-600 hover:bg-purple-700"
                            >
                                <Link href="/signup">Start Pro Trial</Link>
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Startup/Agency Plan */}
                    <Card className="flex flex-col border-zinc-200 dark:border-zinc-800">
                        <CardHeader>
                            <CardTitle className="font-medium text-zinc-500">
                                Agency
                            </CardTitle>
                            <span className="my-3 block text-4xl font-bold">
                                ₦45,000{' '}
                                <span className="text-sm font-normal text-zinc-500">
                                    / mo
                                </span>
                            </span>
                            <CardDescription className="text-sm">
                                For teams and startups
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <hr className="border-dashed" />
                            <ul className="list-outside space-y-3 text-sm">
                                {[
                                    'Everything in Pro Plan',
                                    'Up to 5 team members',
                                    'Shared component library',
                                    'Bulk export options',
                                    'Advanced security features',
                                    'Dedicated account manager',
                                ].map((item, index) => (
                                    <li
                                        key={index}
                                        className="flex items-start gap-2"
                                    >
                                        <Check className="size-4 mt-0.5 text-zinc-500" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>

                        <CardFooter className="mt-auto">
                            <Button
                                asChild
                                variant="outline"
                                className="w-full"
                            >
                                <Link href="/signup">Contact Sales</Link>
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </section>
    )
}
