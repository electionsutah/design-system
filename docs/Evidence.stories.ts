import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Demo from './EvidenceDemo.svelte';
const meta = { title: "Components/Evidence popover", component: Demo, tags: ['autodocs'], ...{"args": {"id": "sample-evidence", "title": "Sources and notes"}} } satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default = {};
