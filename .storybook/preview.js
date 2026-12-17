import { createElement } from 'react';

import '../src/index.css';

const THEMED_WRAPPER_STYLE = {
  backgroundColor: 'var(--color-bg)',
  color: 'var(--color-text)',
  fontFamily: 'var(--font-family-base)',
  padding: 'var(--space-6)',
  borderRadius: 'var(--radius-md)',
  transition:
    'background-color var(--transition-base), color var(--transition-base)',
};

function withTheme(Story, context) {
  const theme = context.globals.theme || 'light';

  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme);
  }

  return createElement(
    'div',
    {
      'data-theme': theme,
      style: THEMED_WRAPPER_STYLE,
    },
    createElement(Story),
  );
}

const preview = {
  globalTypes: {
    theme: {
      description: 'Тема оформлення компонентів',
      toolbar: {
        title: 'Тема',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Світла (Light)' },
          { value: 'dark', title: 'Темна (Dark)' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
  decorators: [withTheme],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
