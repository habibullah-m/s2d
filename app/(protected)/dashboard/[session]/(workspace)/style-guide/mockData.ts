import { StyleGuide } from '@/redux/api/style-guide'

export const mockStyleGuide: StyleGuide = {
    theme: 'Omnis Modern UI',
    description:
        'A clean, accessible, and high-contrast design system optimized for modern web and cross-platform applications.',
    colorSections: [
        {
            title: 'Primary Colours',
            swatches: [
                {
                    name: 'Primary Blue',
                    hexColor: '#2563EB',
                    description:
                        'Used for primary actions, buttons, and active states.',
                },
                {
                    name: 'Primary Dark',
                    hexColor: '#1E40AF',
                    description: 'Used for hover states on primary elements.',
                },
                {
                    name: 'Primary Light',
                    hexColor: '#DBEAFE',
                    description:
                        'Used for subtle backgrounds and light highlights.',
                },
            ],
        },
        {
            title: 'Secondary & Accent Colors',
            swatches: [
                {
                    name: 'Accent Violet',
                    hexColor: '#8B5CF6',
                    description:
                        'Used for calls to action and highlighting new features.',
                },
                {
                    name: 'Secondary Slate',
                    hexColor: '#64748B',
                    description: 'Used for secondary buttons and muted text.',
                },
            ],
        },
        {
            title: 'UI Component Colors',
            swatches: [
                {
                    name: 'Surface White',
                    hexColor: '#FFFFFF',
                    description:
                        'Main background color for cards, modals, and dropdowns.',
                },
                {
                    name: 'Surface Muted',
                    hexColor: '#F8FAFC',
                    description:
                        'Background for secondary sidebars and sections.',
                },
                {
                    name: 'Border Subtle',
                    hexColor: '#E2E8F0',
                    description: 'Used for subtle dividers and card borders.',
                },
            ],
        },
        {
            title: 'Utility & Form Colors',
            swatches: [
                {
                    name: 'Input Background',
                    hexColor: '#F1F5F9',
                    description:
                        'Default background color for text inputs and textareas.',
                },
                {
                    name: 'Placeholder Text',
                    hexColor: '#94A3B8',
                    description: 'Color for empty input hints.',
                },
                {
                    name: 'Focus Ring',
                    hexColor: '#3B82F6',
                    description: 'Used for keyboard navigation focus outlines.',
                },
            ],
        },
        {
            title: 'Status & Feedback Colors',
            swatches: [
                {
                    name: 'Success Green',
                    hexColor: '#10B981',
                    description:
                        'Used for success toasts, checkmarks, and positive trends.',
                },
                {
                    name: 'Error Red',
                    hexColor: '#EF4444',
                    description:
                        'Used for destructive actions, errors, and validation failures.',
                },
                {
                    name: 'Warning Yellow',
                    hexColor: '#F59E0B',
                    description:
                        'Used for alerts that require attention but are not blocking.',
                },
                {
                    name: 'Info Blue',
                    hexColor: '#3B82F6',
                    description:
                        'Used for neutral informational banners and tooltips.',
                },
            ],
        },
    ],
    typographySections: [
        {
            title: 'Headings',
            styles: [
                {
                    name: 'Display 1',
                    fontFamily: '"Inter", sans-serif',
                    fontSize: '3.5rem',
                    fontWeight: '800',
                    lineHeight: '1.2',
                    letterSpacing: '-0.02em',
                    description:
                        'Used for hero sections and major landing page titles.',
                },
                {
                    name: 'Heading 1 (H1)',
                    fontFamily: '"Inter", sans-serif',
                    fontSize: '2.5rem',
                    fontWeight: '700',
                    lineHeight: '1.25',
                    letterSpacing: '-0.01em',
                    description:
                        'Primary page titles and main section headers.',
                },
                {
                    name: 'Heading 2 (H2)',
                    fontFamily: '"Inter", sans-serif',
                    fontSize: '2rem',
                    fontWeight: '600',
                    lineHeight: '1.3',
                    description: 'Secondary section headers and card titles.',
                },
            ],
        },
        {
            title: 'Body Text',
            styles: [
                {
                    name: 'Body Large',
                    fontFamily: '"Inter", sans-serif',
                    fontSize: '1.125rem',
                    fontWeight: '400',
                    lineHeight: '1.6',
                    description:
                        'Used for introductory paragraphs and articles.',
                },
                {
                    name: 'Body Default',
                    fontFamily: '"Inter", sans-serif',
                    fontSize: '1rem',
                    fontWeight: '400',
                    lineHeight: '1.5',
                    description:
                        'Standard text for most UI elements and paragraphs.',
                },
                {
                    name: 'Body Small',
                    fontFamily: '"Inter", sans-serif',
                    fontSize: '0.875rem',
                    fontWeight: '400',
                    lineHeight: '1.5',
                    description:
                        'Used for secondary descriptions, timestamps, and metadata.',
                },
            ],
        },
        {
            title: 'UI & Technical',
            styles: [
                {
                    name: 'Button Label',
                    fontFamily: '"Inter", sans-serif',
                    fontSize: '1rem',
                    fontWeight: '600',
                    lineHeight: '1',
                    letterSpacing: '0.01em',
                    description: 'Used for primary and secondary button text.',
                },
                {
                    name: 'Overline',
                    fontFamily: '"Inter", sans-serif',
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    lineHeight: '1.5',
                    letterSpacing: '0.05em',
                    description:
                        'Uppercase text used for small labels and taxonomy.',
                },
                {
                    name: 'Code Snippet',
                    fontFamily: '"Fira Code", monospace',
                    fontSize: '0.875rem',
                    fontWeight: '400',
                    lineHeight: '1.6',
                    description:
                        'Used for inline code, API keys, and code blocks.',
                },
            ],
        },
    ],
}
