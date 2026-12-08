import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Demo from './SearchFieldDemo.svelte';
const meta = { title: 'Components/SearchField', component: Demo, tags: ['autodocs'], parameters: { docs: { description: { component: 'A working search over six main-site record snapshots. The parent demo owns matching; SearchField emits text changes and provides clear/focus behavior. Compare an empty query, prefilled query, no matches, and an optional shortcut hint.' } } }, args: { value: '', label: 'Search people', placeholder: 'Name, office, affiliation, or election year', shortcut: '' } } satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Prefilled: Story = { args: { value: 'Senate' } };
export const NoMatches: Story = { args: { value: 'no matching example record' } };
export const ShortcutHint: Story = { args: { shortcut: '⌘ K' } };
