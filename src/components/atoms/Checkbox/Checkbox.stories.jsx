import { useEffect, useState } from 'react';

import Checkbox from './Checkbox.jsx';

function InteractiveCheckbox(args) {
  const [checked, setChecked] = useState(Boolean(args.checked));

  useEffect(() => {
    setChecked(Boolean(args.checked));
  }, [args.checked]);

  return (
    <Checkbox
      {...args}
      checked={checked}
      onChange={(event) => setChecked(event.target.checked)}
    />
  );
}

const meta = {
  title: 'Atoms/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    label: {
      control: 'text',
    },
  },
  render: (args) => <InteractiveCheckbox {...args} />,
};

export default meta;

export const Unchecked = {
  args: {
    id: 'story-checkbox-unchecked',
    checked: false,
    label: 'Тільки обране',
  },
};

export const Checked = {
  args: {
    id: 'story-checkbox-checked',
    checked: true,
    label: 'Тільки обране (3)',
  },
};

export const Disabled = {
  args: {
    id: 'story-checkbox-disabled',
    checked: false,
    disabled: true,
    label: 'Недоступний фільтр',
  },
};
