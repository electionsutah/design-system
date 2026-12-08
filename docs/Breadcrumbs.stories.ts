import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Component from '../src/Breadcrumbs.svelte';
const meta = { title: 'Components/Breadcrumbs', component: Component, tags: ['autodocs'], parameters: { docs: { description: { component: 'Resolved main-site hierarchy: directory, optional parent record, and current page. Parent items are real navigation links; the current label is text with aria-current. These examples use existing main-site destinations rather than constructing record URLs inside the component.' } } }, args: { parent: { label: 'People', href: 'https://www.electionsutah.org/people/' }, current: 'Spencer J. Cox' } } satisfies Meta<typeof Component>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const County: Story = { args: { parent: { label: 'Places', href: 'https://www.electionsutah.org/places/' }, current: 'Salt Lake County' } };
export const ElectionYear: Story = { args: { parent: { label: 'Election years', href: 'https://www.electionsutah.org/elections/' }, current: '2024' } };
export const NestedRecord: Story = { args: { parent: [{ label: 'Election years', href: 'https://www.electionsutah.org/elections/' }, { label: '2024', href: 'https://www.electionsutah.org/elections/2024/' }], current: 'U.S. Senate · archived results' } };
