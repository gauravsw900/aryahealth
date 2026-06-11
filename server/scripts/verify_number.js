// Verifies a phone number as a Twilio "Verified Caller ID" via the API directly —
// bypasses the Console UI entirely.
//
// Usage: node scripts/verify_number.js +1XXXXXXXXXX
//
// What happens:
//   1. This script asks Twilio to start a verification for the given number.
//   2. Twilio's response includes a 6-digit `validationCode`.
//   3. Twilio immediately calls that phone number.
//   4. When you answer, an automated voice asks you to enter the code shown
//      in this script's output, using your phone's keypad.
//   5. Once you enter it correctly, the number is verified and can be used
//      as TEST_PATIENT_PHONE_NUMBER / receive calls from your trial account.

import { twilioClient } from '../src/twilioClient.js';

async function main() {
  const phoneNumber = process.argv[2];
  if (!phoneNumber) {
    console.error('Usage: node scripts/verify_number.js +13476523567');
    process.exit(1);
  }

  const validation = await twilioClient.validationRequests.create({
    phoneNumber,
    friendlyName: 'Arya Intake Test Number',
  });

  console.log('\n=== Verification started ===');
  console.log(`Phone number: ${validation.phoneNumber}`);
  console.log(`Your verification code: ${validation.validationCode}`);
  console.log('\nTwilio is calling this number now.');
  console.log('Answer the call and enter the code above on your keypad when prompted.');
  console.log('Once entered correctly, the number will show up under Verified Caller IDs.\n');
}

main().catch((err) => {
  console.error('Failed to start verification:', err.message);
  process.exit(1);
});
