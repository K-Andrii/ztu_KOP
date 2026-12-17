import Card from './Card.jsx';

const meta = {
  title: 'Atoms/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    padding: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg'],
    },
  },
};

export default meta;

export const SmallPadding = {
  args: {
    padding: 'sm',
    children: 'Картка з компактним внутрішнім відступом (sm).',
  },
};

export const MediumPadding = {
  args: {
    padding: 'md',
    children: 'Картка зі стандартним внутрішнім відступом (md).',
  },
};

export const LargePadding = {
  args: {
    padding: 'lg',
    children: 'Картка зі збільшеним внутрішнім відступом для секцій (lg).',
  },
};
