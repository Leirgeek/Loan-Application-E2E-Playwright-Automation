export const phoneNumberCases = [
  {
    name: 'valid phone number',
    value: '+7283220590',
    valid: true
  },
  {
    name: 'empty phone number',
    value: '',
    valid: false,
    error: 'Phone number is required'
  },
  {
    name: 'less than 10 digits',
    value: '7283220',
    valid: false
  },
  {
    name: 'contains letters',
    value: '+72ABC2059',
    valid: false
  },
  {
    name: 'contains special characters',
    value: '+72@#20590',
    valid: false
  },
  {
    name: 'leading and trailing spaces',
    value: ' +7283220590 ',
    valid: true
  }
];
