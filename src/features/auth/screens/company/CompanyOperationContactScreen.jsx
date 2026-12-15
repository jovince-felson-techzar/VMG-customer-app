import React from 'react';
import RegistrationStep from '../../components/RegistrationStep';
import { OPERATION_CONTACT_SECTIONS } from '../../registrationFields';

/** Company 4 / 6 – Operation contact. */
const CompanyOperationContactScreen = ({ navigation }) => (
  <RegistrationStep
    step={4}
    total={6}
    title="Operation contact"
    description="Who VMG calls about pickups, drivers and day-to-day trips."
    sections={OPERATION_CONTACT_SECTIONS}
    onContinue={() => navigation.navigate('CompanyFinanceContact')}
  />
);

export default CompanyOperationContactScreen;
