import type { Preview } from "@storybook/react";
// @ts-ignore - CSS import is valid in Vite
import '../src/styles/globals.css';

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        {
          name: 'light',
          value: '#f4f4f5',
        },
        {
          name: 'dark',
          value: '#18181b',
        },
      ],
    },
  },
};

export default preview;