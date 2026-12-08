import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Demo from './IndexCardDemo.svelte';
const meta = { title: 'Components/IndexCard', component: Demo, tags: ['autodocs'], parameters: { docs: { description: { component: 'Real main-site record snapshots in a responsive 360px container, matching a card within a directory grid. Person, place, affiliation and election-year variants show the shared anatomy. Sources and notes demonstrates an independent utility action outside the record link.' } } }, args: { kind: 'person', recordIndex: 0, withSources: false, longTitle: false }, argTypes: { kind: { control: 'select', options: ['person', 'place', 'party', 'election'] } } } satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Place: Story = { args: { kind: 'place' } };
export const Party: Story = { args: { kind: 'party', recordIndex: 1 } };
export const Election: Story = { args: { kind: 'election' } };
export const LongTitle: Story = { args: { longTitle: true } };
export const SourcesAndNotes: Story = { args: { withSources: true } };

export const Portrait = { args: { recordIndex: 3, withPhoto: true } };
