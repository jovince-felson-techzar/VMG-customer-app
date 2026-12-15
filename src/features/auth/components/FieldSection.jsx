import React, { memo, useCallback, useRef } from 'react';
import FormSection from '../../../components/ui/FormSection';
import FormRow from '../../../components/ui/FormRow';
import { useScrollToInput } from '../../../components/layout/KeyboardScrollContext';
import { useRegistrationField } from '../hooks';
import { useRegistrationForm } from './RegistrationFormContext';

/**
 * One form row bound to its own field in the registration store.
 * Only this row re-renders while the user types in it.
 */
const BoundRow = memo(({ field }) => {
  const { key, type = 'input', label, placeholder, inputProps } = field;
  const [value, setValue] = useRegistrationField(key);
  const form = useRegistrationForm();
  const scrollToInput = useScrollToInput();
  const inputRef = useRef(null);

  const setInputRef = useCallback(
    node => {
      inputRef.current = node;
      form.registerInput(key, node);
    },
    [form, key],
  );
  const handleFocus = useCallback(() => scrollToInput(inputRef.current), [scrollToInput]);
  const handleSubmit = useCallback(() => form.focusNext(key), [form, key]);
  const handleOpenSelect = useCallback(() => form.openSelect(field), [field, form]);

  if (type === 'toggle') {
    return <FormRow type="toggle" label={label} toggled={!!value} onToggle={setValue} />;
  }

  if (type === 'select') {
    return (
      <FormRow
        type="select"
        label={label}
        placeholder={placeholder}
        value={value}
        onPress={handleOpenSelect}
      />
    );
  }

  if (type === 'locked') {
    return <FormRow type="locked" label={label} value={field.value} />;
  }

  const isLast = form.isLastInput(key);

  return (
    <FormRow
      ref={setInputRef}
      label={label}
      placeholder={placeholder}
      value={value ?? ''}
      onChangeText={setValue}
      onFocus={handleFocus}
      returnKeyType={isLast ? 'done' : 'next'}
      submitBehavior={isLast ? 'blurAndSubmit' : 'submit'}
      onSubmitEditing={handleSubmit}
      {...inputProps}
    />
  );
});

/**
 * Renders one section from registrationFields.js.
 *
 * @param {object} section - { title, note, fields }
 */
const FieldSection = ({ section }) => (
  <FormSection title={section.title} note={section.note}>
    {section.fields.map(field => (
      <BoundRow key={field.key} field={field} />
    ))}
  </FormSection>
);

export default memo(FieldSection);
