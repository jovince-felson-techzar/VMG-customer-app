import React from 'react';
import RegistrationStep from '../../components/RegistrationStep';
import { POD_CONTACT_SECTIONS } from '../../registrationFields';
import { CUSTOMER_TYPES } from '../../registrationPayload';
import { useRegistrationSubmit } from '../../hooks';

/** Company 6 / 6 – POD (proof of delivery) contact. Submits the registration. */
const CompanyPodContactScreen = () => {
  const [submit, submitting] = useRegistrationSubmit(CUSTOMER_TYPES.COMPANY);

  return (
    <RegistrationStep
      step={6}
      total={6}
      title="POD contact"
      description="Who receives the proof of delivery softcopy after each trip."
      sections={POD_CONTACT_SECTIONS}
      buttonTitle={submitting ? 'Submitting…' : 'Submit registration'}
      onContinue={submit}
      busy={submitting}
    />
  );
};

export default CompanyPodContactScreen;
