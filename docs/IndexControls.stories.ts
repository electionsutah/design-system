import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Demo from './IndexControlsDemo.svelte';
const meta = {
  title: 'Components/IndexControls', component: Demo, tags: ['autodocs'],
  parameters: { docs: { description: { component: 'A working directory built from a small main-site record snapshot. Search words, combine filters, remove chips, clear all, switch between cards and a sortable table, and recover from no results. Facet counts exclude their own facet and include the other active filters. These example matching rules live in the demo; IndexControls only requests state changes through callbacks.' } } },
  args: { dataset: 'people', initialQuery: '', initialSelection: {}, initialView: 'grid', exampleName: 'People directory' },
  argTypes: { dataset: { control: 'select', options: ['people', 'places', 'parties', 'elections'] }, initialView: { control: 'select', options: ['grid', 'list'] } },
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Interactive: Story = {};
export const ActiveFilters: Story = { args: { exampleName: 'Filtered people', initialSelection: { party: ['Utah Republican Party'], year: ['2024'] } } };
export const ListView: Story = { args: { exampleName: 'People table', initialView: 'list' } };
export const SearchResults: Story = { args: { exampleName: 'Senate search', initialQuery: 'Senate' } };
export const NoResults: Story = { args: { exampleName: 'Empty search', initialQuery: 'no matching example record' } };
export const Places: Story = { args: { dataset: 'places', exampleName: 'Places directory' } };
export const Parties: Story = { args: { dataset: 'parties', exampleName: 'Affiliations directory' } };
export const ElectionYears: Story = { args: { dataset: 'elections', exampleName: 'Election years directory' } };
