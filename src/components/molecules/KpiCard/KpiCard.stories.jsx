import KpiCard from './KpiCard.jsx';

const meta = {
  title: 'Molecules/KpiCard',
  component: KpiCard,
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
    },
    value: {
      control: 'text',
    },
    trend: {
      control: 'text',
    },
    trendVariant: {
      control: 'select',
      options: ['default', 'accent', 'success', 'danger'],
    },
  },
};

export default meta;

export const Cases = {
  args: {
    title: 'Усього випадків',
    value: '704 753 890',
    trend: '+12 450 за сьогодні',
    trendVariant: 'accent',
  },
};

export const Recovered = {
  args: {
    title: 'Одужань',
    value: '675 619 811',
    trend: '95.9% одужань',
    trendVariant: 'success',
  },
};

export const Deaths = {
  args: {
    title: 'Смертей',
    value: '7 010 681',
    trend: '0.99% летальність',
    trendVariant: 'danger',
  },
};
