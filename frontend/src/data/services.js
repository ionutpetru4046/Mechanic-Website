import brakeImg from '../assets/brake-repairs.jpg';

const services = {
  'brake-repairs': {
    slug: 'brake-repairs',
    title: 'Brake Repairs',
    cardTitle: 'Brake Repair',
    bookingService: 'Brake Repair',

    eyebrow: 'Professional Car Maintenance',
    heading: 'Professional Brake Repairs in Dublin',

    description:
      'Reliable brake inspection, maintenance and repair to help keep your vehicle safe on the road.',

    image: brakeImg,
    imageAlt: 'Brake disc and brake system inspection',

    introduction:
      'Your braking system plays an essential role in vehicle safety. If you notice unusual noises, changes in braking performance or warning lights, it is important to have your brakes inspected.',

    problems: [
      {
        title: 'Squeaking or Grinding Noises',
        description:
          'Unusual noises when braking can indicate worn brake pads or other brake system issues.',
      },
      {
        title: 'Reduced Braking Performance',
        description:
          'If your vehicle takes longer to stop or braking feels different, an inspection may be necessary.',
      },
      {
        title: 'Brake Warning Lights',
        description:
          'Dashboard warnings can indicate a problem that requires professional attention.',
      },
      {
        title: 'Vibration When Braking',
        description:
          'Vibrations through the steering wheel or brake pedal can indicate issues within the braking system.',
      },
    ],

    benefits: [
      'Brake system inspection',
      'Brake pad and disc assessment',
      'Identification of potential brake issues',
      'Repair recommendations based on inspection',
    ],

    faqs: [
      {
        question: 'How do I know if my brakes need attention?',
        answer:
          'Common warning signs include unusual noises, vibrations, reduced braking performance and dashboard warning lights.',
      },
      {
        question: 'Can I drive with noisy brakes?',
        answer:
          'Noisy brakes should be inspected as soon as possible. If braking performance is reduced or you suspect a serious fault, avoid driving and arrange professional assistance.',
      },
      {
        question: 'Do I need an appointment?',
        answer:
          'We recommend booking an appointment so the workshop can plan your vehicle inspection.',
      },
    ],
  },
};

export default services;
