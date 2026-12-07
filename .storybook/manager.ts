import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';
addons.setConfig({ theme: create({ base: 'light', brandTitle: 'Elections Utah · Design', brandUrl: 'https://design.electionsutah.org', colorPrimary: '#006eb7', colorSecondary: '#006eb7', appBg: '#f8f8f6', appContentBg: '#ffffff', textColor: '#31302d', fontBase: "'Noto Sans', sans-serif", fontCode: 'ui-monospace, monospace' }) });
