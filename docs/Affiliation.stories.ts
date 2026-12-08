import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Affiliation from '../src/Affiliation.svelte';
const meta = {
  title: 'Components/Affiliation', component: Affiliation, tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Pair an explicit affiliation label with a supplementary color marker. The website determines the affiliation; this primitive does not infer it. Keep unknown, unaffiliated, and nonpartisan distinct.' } } },
  args: { label: 'Democratic', party: 'democratic' },
  argTypes: { party: { control: 'select', options: ['democratic', 'republican', 'forward', 'libertarian', 'constitution', 'party-green', 'independent-american', 'united-utah', 'unaffiliated', 'nonpartisan'] } },
} satisfies Meta<typeof Affiliation>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Republican: Story = { args: { label: 'Republican', party: 'republican' } };
export const Nonpartisan: Story = { args: { label: 'Nonpartisan', party: 'nonpartisan' } };
export const Unaffiliated: Story = { args: { label: 'Unaffiliated', party: 'unaffiliated' } };
export const LongLabel: Story = { args: { label: 'Independent American · affiliation as reported in the historical source', party: 'independent-american' } };
