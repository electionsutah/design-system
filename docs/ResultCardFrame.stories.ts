import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Demo from './SharedResultsDemo.svelte';
const meta = { title: 'Components/ResultCardFrame', component: Demo, tags: ['autodocs'], parameters: { docs: { description: { component: 'Real 2024 archived statewide contests show names, affiliation labels, vote shares, counts, source notes, and additional status content. ResultCardFrame supplies the layout and slots; ResultCandidate supplies each row. All example data and calculations live in this documentation, and no winner or certification determination is made.' } } }, args: { contestIndex: 0, detailed: true, exampleId: 'resultcardframe-senate-source' } } satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Composition: Story = {};
export const Governor: Story = { args: { contestIndex: 1, exampleId: 'resultcardframe-governor-source' } };
export const Compact: Story = { args: { detailed: false, exampleId: 'resultcardframe-compact-source' } };
