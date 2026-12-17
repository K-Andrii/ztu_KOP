import Button from './Button.jsx';

const meta = {
  title: 'Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost'],
    },
    size: {
      control: 'radio',
      options: ['sm', 'md'],
    },
    active: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    children: {
      control: 'text',
    },
  },
};

export default meta;

export const Primary = {
  args: {
    variant: 'primary',
    size: 'md',
    children: 'Спробувати знову',
  },
};

export const Secondary = {
  args: {
    variant: 'secondary',
    size: 'md',
    children: 'Скинути фільтри',
  },
};

export const Ghost = {
  args: {
    variant: 'ghost',
    size: 'md',
    children: 'Випадки ▼',
  },
};

export const Active = {
  args: {
    variant: 'secondary',
    size: 'md',
    active: true,
    children: 'В обраному ★',
  },
};

export const Small = {
  args: {
    variant: 'primary',
    size: 'sm',
    children: 'Стовпчиковий',
  },
};

export const Disabled = {
  args: {
    variant: 'secondary',
    size: 'md',
    disabled: true,
    children: 'Недоступна дія',
  },
};
