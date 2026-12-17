import { useEffect, useState } from 'react';

import Input from './Input.jsx';

function InteractiveInput(args) {
  const [value, setValue] = useState(args.value ?? '');

  useEffect(() => {
    setValue(args.value ?? '');
  }, [args.value]);

  return (
    <div style={{ maxWidth: '320px' }}>
      <Input
        {...args}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </div>
  );
}

const meta = {
  title: 'Atoms/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'radio',
      options: ['text', 'search'],
    },
    placeholder: {
      control: 'text',
    },
    value: {
      control: 'text',
    },
    disabled: {
      control: 'boolean',
    },
  },
  render: (args) => <InteractiveInput {...args} />,
};

export default meta;

export const Default = {
  args: {
    id: 'story-input-default',
    type: 'search',
    value: '',
    placeholder: 'Введіть назву країни...',
  },
};

export const WithValue = {
  args: {
    id: 'story-input-filled',
    type: 'search',
    value: 'Ukraine',
    placeholder: 'Введіть назву країни...',
  },
};

export const Disabled = {
  args: {
    id: 'story-input-disabled',
    type: 'text',
    value: 'Поле заблоковано',
    disabled: true,
  },
};
