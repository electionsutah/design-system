import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Demo from './IndexHeaderDemo.svelte';
const meta = {
  title: 'Components/IndexHeader', component: Demo, tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Page-level directory headings using the main website’s copy and decorative photos. Compare People, Offices, Parties, Places, and Election years, or remove the photo for a plain heading. Photo attribution and main-site links accompany each example. IndexHeader supplies the page heading; SortHeader belongs inside a table.' } } },
  args: {"directory": "people", "title": "People", "intro": "Every person in the combined Utah election archive.", "withPhoto": true},
  argTypes: { directory: { control: 'select', options: ['people', 'offices', 'parties', 'places', 'elections'] } },
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Offices: Story = { args: {"directory": "offices", "title": "Offices", "intro": "Municipal, federal, legislative, education, and judicial offices across every archived cycle.", "eyebrow": "Election archive"} };
export const Parties: Story = { args: {"directory": "parties", "title": "Parties", "intro": "Political affiliations represented across the 1960\u20132026 filing data.", "eyebrow": "Election archive"} };
export const Places: Story = { args: {"directory": "places", "title": "Places", "intro": "Browse archived candidates by their published city and county.", "eyebrow": "Election archive"} };
export const Elections: Story = { args: {"directory": "elections", "title": "Election years", "intro": "Browse every cycle in the archive. Municipal coverage includes unofficial newspaper returns for 1989, 1991, 1993 and 1995; the source articles do not cover every jurisdiction. Statewide records are included where Utah published a candidate table, workbook, pamphlet, or canvass. \u201cNot archived\u201d means this site has no candidate dataset for that year.", "eyebrow": "1960\u20132026 archive"} };
export const WithoutPhoto: Story = { args: { withPhoto: false } };
