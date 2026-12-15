import React from 'react';
import RegistrationStep from '../../components/RegistrationStep';
import { INDIVIDUAL_ADDRESS_SECTIONS } from '../../registrationFields';
import { CUSTOMER_TYPES } from '../../registrationPayload';
import { useRegistrationSubmit } from '../../hooks';
import { SPACING } from '../../../../constants/theme';

/** Individual 2 / 2 – Address. Submits the registration. */
const IndividualAddressScreen = () => {
  const [submit, submitting] = useRegistrationSubmit(CUSTOMER_TYPES.INDIVIDUAL);

  return (
    <RegistrationStep
      step={2}
      total={2}
      title="Address"
      description="Your usual pickup or billing address. You can add other pickup points when you book."
      customerType="individual"
      sections={INDIVIDUAL_ADDRESS_SECTIONS}
      sectionGap={SPACING.s22}
      buttonTitle={submitting ? 'Submitting…' : 'Submit registration'}
      onContinue={submit}
      busy={submitting}
    />
  );
};

export default IndividualAddressScreen;
