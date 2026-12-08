import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Demo from './EvidenceDemo.svelte';
const meta = { title: 'Components/Evidence popover', component: Demo, tags: ['autodocs'], parameters: { docs: { description: { component: 'A sourced filing claim placed beside its Sources and notes action. The popup links the exact filing, snapshot export, and full person history. Open with the keyboard, dismiss with Escape or an outside click, and check the close control.' } } }, args: { id: 'sample-evidence', title: 'Sources and notes', personIndex: 0 } } satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const HistoricalFiling: Story = { args: { id: 'historical-filing-evidence', title: 'Historical filing · Mike Lee', personIndex: 4 } };
