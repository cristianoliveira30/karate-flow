// Public repository: the footer link and the "contribute" prompt. Empty hides both.
export const repoUrl = 'https://github.com/cristianoliveira30/karate-flow';

// Donation channels. Leave a field empty until the account exists: the support page only lists filled ones,
// and with none filled every support link disappears.
export const sponsor = {
  github: 'cristianoliveira30', // github.com/sponsors/<this>
  kofi: 'cristianoliveira30', // ko-fi.com/<this>
  pixKey: '+5591981270277', // shown publicly; the owner chose this key
  pixName: 'Cristian Oliveira', // the bank app shows the full legal name on payment
};
export const hasDonation = Boolean(sponsor.github || sponsor.kofi || sponsor.pixKey);
