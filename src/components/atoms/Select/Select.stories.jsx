import { useEffect, useState } from 'react';

import { CONTINENT_OPTIONS } from '@/constants/filters.js';

import Select from './Select.jsx';

function InteractiveSelect(args) {
  const [value, setValue] = useState(args.value ?? 'All');

  useEffect(() => {
    setValue(args.value ?? 'All');
  }, [args.value]);

  return (
    <div style={{ maxWidth: '320px' }}>
      <Select
        {...args}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </div>
  );
}

const meta = {
  title: 'Atoms/Select',
  component: Select,
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'select',
      options: CONTINENT_OPTIONS.map((item) => item.value),
    },
    disabled: {
      control: 'boolean',
    },
  },
  render: (args) => <InteractiveSelect {...args} />,
};

export default meta;

export const Default = {
  args: {
    id: 'story-select-default',
    value: 'All',
    options: CONTINENT_OPTIONS,
  },
};

export const SelectedValue = {
  args: {
    id: 'story-select-europe',
    value: 'Europe',
    options: CONTINENT_OPTIONS,
  },
};

export const Disabled = {
  args: {
    id: 'story-select-disabled',
    value: 'Europe',
    options: CONTINENT_OPTIONS,
    disabled: true,
  },
};
