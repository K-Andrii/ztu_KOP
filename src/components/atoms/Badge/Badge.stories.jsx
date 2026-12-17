import Badge from './Badge.jsx';

const meta = {
  title: 'Atoms/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'accent', 'success', 'danger'],
    },
    children: {
      control: 'text',
    },
  },
};

export default meta;

export const Default = {
  args: {
    variant: 'default',
    children: 'Знайдено: 42 із 231',
  },
};

export const Accent = {
  args: {
    variant: 'accent',
    children: '+12 450 за сьогодні',
  },
};

export const Success = {
  args: {
    variant: 'success',
    children: '96.4% одужань',
  },
};

export const Danger = {
  args: {
    variant: 'danger',
    children: '1.02% летальність',
  },
};

export const AllVariants = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
      <Badge variant="default">За замовчуванням</Badge>
      <Badge variant="accent">Акцентний</Badge>
      <Badge variant="success">Успіх</Badge>
      <Badge variant="danger">Небезпека</Badge>
    </div>
  ),
};
