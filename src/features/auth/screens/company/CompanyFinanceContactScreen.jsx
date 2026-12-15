import React from 'react';
import RegistrationStep from '../../components/RegistrationStep';
import { FINANCE_CONTACT_SECTIONS } from '../../registrationFields';

/** Company 5 / 6 – Finance contact. */
const CompanyFinanceContactScreen = ({ navigation }) => (
  <RegistrationStep
    step={5}
    total={6}
    title="Finance contact"
    description="Who receives invoices and handles payment."
    sections={FINANCE_CONTACT_SECTIONS}
    onContinue={() => navigation.navigate('CompanyPodContact')}
  />
);

export default CompanyFinanceContactScreen;
