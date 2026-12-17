import QueryStatus from './QueryStatus.jsx';

const meta = {
  title: 'Molecules/QueryStatus',
  component: QueryStatus,
  tags: ['autodocs'],
  argTypes: {
    isLoading: {
      control: 'boolean',
    },
    isError: {
      control: 'boolean',
    },
    isEmpty: {
      control: 'boolean',
    },
    emptyMessage: {
      control: 'text',
    },
  },
};

export default meta;

export const Loading = {
  args: {
    isLoading: true,
    isError: false,
    isEmpty: false,
  },
};

export const Error = {
  args: {
    isLoading: false,
    isError: true,
    isEmpty: false,
    onRetry: () => {},
  },
};

export const Empty = {
  args: {
    isLoading: false,
    isError: false,
    isEmpty: true,
    emptyMessage: 'За обраними фільтрами країн не знайдено.',
  },
};
