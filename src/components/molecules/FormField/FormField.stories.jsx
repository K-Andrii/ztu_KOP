import { useState } from 'react';

import Input from '@/components/atoms/Input/Input.jsx';
import Select from '@/components/atoms/Select/Select.jsx';
import { CONTINENT_OPTIONS } from '@/constants/filters.js';

import FormField from './FormField.jsx';

function InputFieldPreview(args) {
  const [value, setValue] = useState('');

  return (
    <div style={{ maxWidth: '320px' }}>
      <FormField {...args}>
        <Input
          id={args.htmlFor}
          type="search"
          value={value}
          placeholder="Введіть назву країни..."
          onChange={(event) => setValue(event.target.value)}
        />
      </FormField>
    </div>
  );
}

function SelectFieldPreview(args) {
  const [value, setValue] = useState('Europe');

  return (
    <div style={{ maxWidth: '320px' }}>
      <FormField {...args}>
        <Select
          id={args.htmlFor}
          value={value}
          options={CONTINENT_OPTIONS}
          onChange={(event) => setValue(event.target.value)}
        />
      </FormField>
    </div>
  );
}

const meta = {
  title: 'Molecules/FormField',
  component: FormField,
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
    },
    htmlFor: {
      control: 'text',
    },
  },
};

export default meta;

export const WithInput = {
  args: {
    label: 'Пошук країни',
    htmlFor: 'field-country-search',
  },
  render: (args) => <InputFieldPreview {...args} />,
};

export const WithSelect = {
  args: {
    label: 'Континент',
    htmlFor: 'field-continent-select',
  },
  render: (args) => <SelectFieldPreview {...args} />,
};
