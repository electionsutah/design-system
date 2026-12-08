import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';
addons.setConfig({ theme: create({ base: 'light', brandTitle: 'Elections Utah design system', brandImage: './brand/logo-editorial-blue.svg', brandUrl: 'https://design.electionsutah.org', colorPrimary: '#006eb7', colorSecondary: '#006eb7', appBg: '#f8f8f6', appContentBg: '#ffffff', appBorderColor: '#e3e2dd', barBg: '#ffffff', brandTarget: '_self', textColor: '#31302d', fontBase: "'Noto Sans', sans-serif", fontCode: 'ui-monospace, monospace' }) });
