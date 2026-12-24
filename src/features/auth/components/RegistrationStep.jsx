import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Keyboard, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import Button from '../../../components/ui/Button';
import StepHeader from '../../../components/ui/StepHeader';
import CustomerTypeChip from '../../../components/ui/CustomerTypeChip';
import SelectSheet from '../../../components/ui/SelectSheet';
import FieldSection from './FieldSection';
import { RegistrationFormContext } from './RegistrationFormContext';
import { registrationStore } from '../registrationStore';
import { getOptionLabels } from '../registrationOptions';
import { SPACING } from '../../../constants/theme';

const getOptions = field => {
  if (field.optionsKey) {
    return getOptionLabels(field.optionsKey);
  }
  if (field.dependsOn) {
    const parentValue = registrationStore.get(field.dependsOn.key);
    return field.dependsOn.map[parentValue] ?? field.options ?? [];
  }
  return field.options ?? [];
};

const RegistrationStep = ({
  step,
  total,
  title,
  description,
  customerType,
  extra,
  sections,
  buttonTitle = 'Continue',
  onContinue,
  busy = false,
  sectionGap = SPACING.s28,
}) => {
  const navigation = useNavigation();
  const [activeSelect, setActiveSelect] = useState(null);
  const inputRefs = useRef(new Map());

  const inputKeys = useMemo(
    () =>
      sections
        .flatMap(section => section.fields)
        .filter(field => (field.type ?? 'input') === 'input')
        .map(field => field.key),
    [sections],
  );

  const form = useMemo(
    () => ({
      registerInput: (key, ref) => {
        if (ref) {
          inputRefs.current.set(key, ref);
        } else {
          inputRefs.current.delete(key);
        }
      },
      focusNext: key => {
        const nextKey = inputKeys[inputKeys.indexOf(key) + 1];
        if (nextKey) {
          inputRefs.current.get(nextKey)?.focus();
        } else {
          Keyboard.dismiss();
        }
      },
      isLastInput: key => inputKeys[inputKeys.length - 1] === key,
      openSelect: field => {
        Keyboard.dismiss();
        setActiveSelect(field);
      },
    }),
    [inputKeys],
  );

  const handleSelect = useCallback(
    option => {
      const field = activeSelect;
      if (!field || registrationStore.get(field.key) === option) {
        return;
      }
      registrationStore.set(field.key, option);
      field.resets?.forEach(key => registrationStore.set(key, undefined));
    },
    [activeSelect],
  );
  const closeSelect = useCallback(() => setActiveSelect(null), []);
  const changeCustomerType = useCallback(
    () => navigation.popTo('CustomerType'),
    [navigation],
  );

  const navBar = useMemo(
    () => ({ title: 'Create account', onBack: navigation.goBack }),
    [navigation],
  );
  const contentStyle = useMemo(
    () => [styles.content, { gap: sectionGap }],
    [sectionGap],
  );

  return (
    <RegistrationFormContext.Provider value={form}>
      <ScreenLayout
        navBar={navBar}
        contentStyle={contentStyle}
        footer={
          <Button title={buttonTitle} onPress={onContinue} disabled={busy} />
        }
      >
        <StepHeader
          step={step}
          total={total}
          title={title}
          description={description}
        />
        {customerType ? (
          <CustomerTypeChip type={customerType} onChange={changeCustomerType} />
        ) : null}
        {extra}
        {sections.map(section => (
          <FieldSection key={section.title} section={section} />
        ))}
      </ScreenLayout>

      <SelectSheet
        visible={!!activeSelect}
        title={activeSelect?.label}
        options={activeSelect ? getOptions(activeSelect) : undefined}
        value={
          activeSelect ? registrationStore.get(activeSelect.key) : undefined
        }
        onSelect={handleSelect}
        onClose={closeSelect}
      />
    </RegistrationFormContext.Provider>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.s24,
  },
});

export default RegistrationStep;
