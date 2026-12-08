import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Demo from './CardDemo.svelte';
const meta = { title: "Components/Card", component: Demo, tags: ['autodocs'], ...{"args": {"title": "Explore Utah elections", "eyebrow": "Election archive", "href": "https://www.electionsutah.org/elections/"}} } satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default = {};
export const LongTitle = { args: { title: 'A long descriptive title that wraps across several lines on narrow screens' } };

export const PeopleDirectory = { args: { title: 'Explore people', eyebrow: 'Election archive', href: 'https://www.electionsutah.org/people/', description: 'Follow a person’s published filing history across offices and election years.' } };
export const PlacesDirectory = { args: { title: 'Explore places', eyebrow: 'Utah communities', href: 'https://www.electionsutah.org/places/', description: 'Browse the archive by county and community, with source records available beside the claims they support.' } };
