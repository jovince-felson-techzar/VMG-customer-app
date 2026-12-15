import React from 'react';
import RegistrationStep from '../../components/RegistrationStep';
import { COMPANY_ADDRESS_SECTIONS } from '../../registrationFields';

/** Company 2 / 6 – Address & phone. */
const CompanyAddressScreen = ({ navigation }) => (
  <RegistrationStep
    step={2}
    total={6}
    title="Address & phone"
    description="Your registered business address and main phone lines."
    sections={COMPANY_ADDRESS_SECTIONS}
    onContinue={() => navigation.navigate('CompanyBilling')}
  />
);

export default CompanyAddressScreen;
