import ViewToggle from './ViewToggle.jsx';

const meta = {
  title: 'Molecules/ViewToggle',
  component: ViewToggle,
  tags: ['autodocs'],
  argTypes: {
    isDark: {
      control: 'boolean',
    },
  },
};

export default meta;

export const LightMode = {
  args: {
    isDark: false,
    onToggle: () => {},
  },
};

export const DarkMode = {
  args: {
    isDark: true,
    onToggle: () => {},
  },
};
