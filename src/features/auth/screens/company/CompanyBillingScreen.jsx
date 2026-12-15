import React from 'react';
import RegistrationStep from '../../components/RegistrationStep';
import { COMPANY_BILLING_SECTIONS } from '../../registrationFields';

/** Company 3 / 6 – Billing & tax. */
const CompanyBillingScreen = ({ navigation }) => (
  <RegistrationStep
    step={3}
    total={6}
    title="Billing & tax"
    description="Used for invoicing. Billing cycle decides whether trips are billed singly, weekly or monthly."
    sections={COMPANY_BILLING_SECTIONS}
    onContinue={() => navigation.navigate('CompanyOperationContact')}
  />
);

export default CompanyBillingScreen;
