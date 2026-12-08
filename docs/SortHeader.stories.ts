import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Demo from './SortHeaderDemo.svelte';
const meta = {
  title: 'Components/SortHeader', component: Demo, tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Interactive table headings shown in context with a small snapshot of real main-site filing records. Sort names, affiliation, years, or numeric filing counts. SortHeader renders a th and emits a column key; the consuming table owns its rows, comparison function, and sort state. This differs from IndexHeader, which introduces the whole directory page.' } } },
  args: { dataset: 'people', initialSort: null },
  argTypes: { dataset: { control: 'select', options: ['people', 'parties', 'places', 'elections'] } },
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Interactive: Story = {};
export const Parties: Story = { args: { dataset: 'parties' } };
export const Places: Story = { args: { dataset: 'places' } };
export const ElectionYears: Story = { args: { dataset: 'elections' } };
export const NameDescending: Story = { args: { initialSort: { key: 'name', direction: 'desc' } } };
export const MostFilingsFirst: Story = { args: { initialSort: { key: 'filings', direction: 'desc' } } };
