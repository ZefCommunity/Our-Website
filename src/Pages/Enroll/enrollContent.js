import {
  PROGRAMME_COMMENCEMENT_DATE,
  PROGRAMME_PATHS_LABEL,
  PROGRAMME_REGISTRATION_DEADLINE,
} from '../../config/programmeRegistration';

export const ENROLL_PAGE = {
  eyebrow: 'Edition 007',
  heroTitle: 'Applications for this edition are closed',
  heroDescription: `You can still express your interest in ZEF's Bootcamp programme, including ${PROGRAMME_PATHS_LABEL}. This will not place you in edition 007 or the current bootcamp. We will use your registration to position you for subsequent editions when those have commenced.`,
  heroCta: 'Express your interest',
  closedLabel: 'Applications closed',
  currentBootcampLabel: 'Current bootcamp',
  currentBootcampValue: `Commences ${PROGRAMME_COMMENCEMENT_DATE}`,
  registrationDeadline: PROGRAMME_REGISTRATION_DEADLINE,
  commencementDate: PROGRAMME_COMMENCEMENT_DATE,
};

export const ENROLL_FORM_COPY = {
  title: 'Express your interest',
  intro: 'This form does not enrol you in edition 007 or the current bootcamp. Share your details so we can position you for a subsequent edition. Fields marked with * are required.',
  submitLabel: 'Submit Expression of Interest',
  submittingLabel: 'Submitting…',
  consentLabel:
    'I agree to receive communications from Zurfte Empowercare Foundation regarding future training opportunities.',
};

export const ENROLL_SUCCESS_COPY = {
  title: 'Thank You!',
  message:
    'Thank you for expressing your interest. This does not enrol you in edition 007 or the current bootcamp.',
  detail:
    'We will email you when a subsequent edition is ready. Please keep an eye on your inbox.',
  authenticityTitle: 'Stay safe from unofficial messages',
  authenticityBody:
    'Zurfte Empowercare Foundation (ZEF) will never contact applicants through WhatsApp, Telegram, or direct messages. All official communication regarding applications and pilot programmes will come exclusively from:',
  authenticityFooter:
    'Please disregard messages from unofficial channels claiming to represent ZEF.',
  homeCta: 'Return to Home',
};
