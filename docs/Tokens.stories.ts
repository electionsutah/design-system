import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Demo from './TokenGallery.svelte';
const meta = { title: "Foundations/Token explorer", component: Demo, tags: ['autodocs'], ...{"args": {"group": "all"}, "argTypes": {"group": {"control": "select", "options": ["all", "color", "space", "font", "text", "radius", "shadow", "layout"]}}} } satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;
export const AllTokens = {};
export const Colors = { args: { group: 'color' } };
export const Spacing = { args: { group: 'space' } };
export const Typography = { args: { group: 'font' } };

export const TypeScale = { args: { group: 'text' } };
export const Layout = { args: { group: 'layout' } };
