import brakeImg from '../assets/brake-repairs.jpg';
import engineImg from '../assets/engine-diagnostic.jpg';
import oilImg from '../assets/oil-change.jpg';
import wheelImg from '../assets/wheel-alignment.jpg';
import acImg from '../assets/ac-repair.jpg';
import nctImg from '../assets/nct-banner.webp';
import tyresImg from '../assets/tyres.jpg';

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

  'engine-diagnostics': {
    slug: 'engine-diagnostics',
    title: 'Engine Diagnostics',
    cardTitle: 'Engine Diagnostics',
    bookingService: 'Engine Diagnostics',

    eyebrow: 'Professional Engine Diagnostics',
    heading: 'Engine Diagnostics in Dublin',

    description:
      'Accurate engine diagnostics to help identify warning lights, performance issues and potential vehicle faults.',

    image: engineImg,
    imageAlt: 'Professional vehicle engine diagnostics',

    introduction:
      'Modern vehicles rely on electronic systems to monitor engine performance. Diagnostic checks help identify fault codes and provide a clearer understanding of issues affecting your vehicle.',

    problems: [
      {
        title: 'Engine Warning Light',
        description:
          'An illuminated engine warning light can indicate a fault that needs further investigation.',
      },
      {
        title: 'Loss of Engine Power',
        description:
          'Reduced acceleration or unusual engine performance may indicate an underlying issue.',
      },
      {
        title: 'Rough Idling',
        description:
          'Unstable engine idling or unusual vibrations can be signs of engine or sensor-related problems.',
      },
      {
        title: 'Increased Fuel Consumption',
        description:
          'Unexpected changes in fuel consumption may indicate an issue affecting engine efficiency.',
      },
    ],

    benefits: [
      'Electronic vehicle diagnostic checks',
      'Fault code identification',
      'Investigation of engine warning lights',
      'Clear recommendations based on diagnostic findings',
    ],

    faqs: [
      {
        question: 'What is an engine diagnostic check?',
        answer:
          'It involves connecting diagnostic equipment to your vehicle to retrieve fault codes and help identify potential problems.',
      },
      {
        question: 'When should I book an engine diagnostic check?',
        answer:
          'You should book an engine diagnostic check when a warning light appears or you notice unusual engine behaviour. If the warning light is flashing or the vehicle is running abnormally, stop safely and seek professional advice.',
      },
      {
        question: 'Will diagnostics automatically fix the problem?',
        answer:
          'No. Diagnostics help identify potential faults. Any necessary repairs are assessed and discussed separately.',
      },
    ],
  },

  'oil-change': {
    slug: 'oil-change',
    title: 'Oil Change',
    cardTitle: 'Oil Change',
    bookingService: 'Oil Change',

    eyebrow: 'Professional Car Maintenance',
    heading: 'Professional Oil Change in Dublin',

    description:
      'Keep your engine running smoothly with professional oil and filter replacement using quality products.',

    image: oilImg,
    imageAlt: 'Car engine oil and maintenance service',

    introduction:
      'Regular engine oil changes are essential for protecting engine components, reducing friction and maintaining reliable performance. Using the correct oil and replacing the filter at appropriate intervals helps keep your vehicle in good condition.',

    problems: [
      {
        title: 'Dark or Dirty Engine Oil',
        description:
          'Engine oil naturally collects contaminants over time and should be replaced according to the vehicle manufacturer’s recommendations.',
      },
      {
        title: 'Oil Warning Light',
        description:
          'An oil warning light may indicate low oil pressure or another issue that requires immediate attention.',
      },
      {
        title: 'Unusual Engine Noise',
        description:
          'Insufficient or degraded engine oil can affect lubrication and contribute to unusual engine noises.',
      },
      {
        title: 'Overdue Oil Service',
        description:
          'Missing recommended oil service intervals can increase engine wear over time.',
      },
    ],

    benefits: [
      'Engine oil replacement',
      'Oil filter replacement',
      'Use of suitable oil for your vehicle',
      'General visual inspection during the service',
    ],

    faqs: [
      {
        question: 'How often should I change my engine oil?',
        answer:
          'Oil change intervals depend on your vehicle, engine type and driving conditions. Follow the manufacturer’s recommended service schedule.',
      },
      {
        question: 'Does an oil change include a new filter?',
        answer:
          'An oil service generally includes replacing the oil filter as well as the engine oil.',
      },
      {
        question: 'Can I drive with the oil warning light on?',
        answer:
          'If the oil pressure warning light comes on, stop safely and switch off the engine. Continuing to drive may cause serious engine damage.',
      },
    ],
  },

  'wheel-alignment': {
    slug: 'wheel-alignment',
    title: 'Wheel Alignment',
    cardTitle: 'Wheel Alignment',
    bookingService: 'Wheel Alignment',

    eyebrow: 'Professional Wheel Alignment',
    heading: 'Professional Wheel Alignment in Dublin',

    description:
      'Improve driving stability, tyre life and handling with professional wheel alignment checks and adjustments.',

    image: wheelImg,
    imageAlt: 'Vehicle wheel alignment service',

    introduction:
      'Correct wheel alignment helps your vehicle drive smoothly and predictably. Incorrect alignment can affect handling, cause uneven tyre wear and reduce driving comfort. A professional alignment check helps identify and correct these issues.',

    problems: [
      {
        title: 'Vehicle Pulling to One Side',
        description:
          'If your vehicle drifts left or right on a straight road, the wheel alignment may need checking.',
      },
      {
        title: 'Uneven Tyre Wear',
        description:
          'Incorrect alignment can cause tyres to wear unevenly and may reduce their service life.',
      },
      {
        title: 'Crooked Steering Wheel',
        description:
          'A steering wheel that sits off-centre while driving straight can indicate an alignment issue.',
      },
      {
        title: 'Unstable Handling',
        description:
          'Incorrect wheel angles can affect vehicle stability and steering response.',
      },
    ],

    benefits: [
      'Wheel alignment inspection',
      'Alignment angle assessment',
      'Professional alignment adjustments where required',
      'Recommendations to help reduce uneven tyre wear',
    ],

    faqs: [
      {
        question: 'How do I know if my wheels need alignment?',
        answer:
          'Common signs include uneven tyre wear, the vehicle pulling to one side or an off-centre steering wheel.',
      },
      {
        question: 'Can poor wheel alignment damage my tyres?',
        answer:
          'Yes. Incorrect alignment can contribute to uneven tyre wear and may shorten tyre life.',
      },
      {
        question: 'When should I check my wheel alignment?',
        answer:
          'It is worth checking after hitting a pothole or kerb, replacing suspension components or noticing changes in steering and tyre wear.',
      },
    ],
  },

  'ac-repair': {
    slug: 'ac-repair',
    title: 'Air Conditioning Repair',
    cardTitle: 'AC Repair',
    bookingService: 'AC Repair',

    eyebrow: 'Professional Air Conditioning Service',
    heading: 'Car Air Conditioning Repair in Dublin',

    description:
      'Stay comfortable on the road with professional car air conditioning inspections, servicing and repair.',

    image: acImg,
    imageAlt: 'Car air conditioning system service',

    introduction:
      'Your vehicle’s air conditioning system helps maintain a comfortable cabin temperature and clear visibility. If the system is not cooling effectively, produces unusual smells or makes unexpected noises, a professional inspection can help identify the cause.',

    problems: [
      {
        title: 'Air Conditioning Not Cooling',
        description:
          'Warm air from the vents may indicate a refrigerant, compressor or other air conditioning system issue.',
      },
      {
        title: 'Unusual Smells',
        description:
          'Unpleasant smells from the vents may indicate moisture or contamination within the ventilation system.',
      },
      {
        title: 'Weak Airflow',
        description:
          'Reduced airflow can be caused by a blocked cabin filter or another ventilation system issue.',
      },
      {
        title: 'Unusual Noises',
        description:
          'Unexpected noises when the air conditioning is running may indicate a component that needs inspection.',
      },
    ],

    benefits: [
      'Air conditioning system inspection',
      'Assessment of cooling performance',
      'Identification of potential system faults',
      'Repair recommendations based on inspection',
    ],

    faqs: [
      {
        question: 'Why is my car air conditioning not blowing cold air?',
        answer:
          'Possible causes include low refrigerant levels, compressor issues or other faults. A professional inspection can help identify the problem.',
      },
      {
        question: 'How often should my car AC system be checked?',
        answer:
          'It is a good idea to have the system checked if cooling performance decreases, unusual smells develop or you notice other changes.',
      },
      {
        question:
          'Does an AC inspection always include a refrigerant recharge?',
        answer:
          'Not necessarily. The system should be inspected first to identify the cause of the problem and determine whether any service or repair is required.',
      },
    ],
  },

  'nct-preparation': {
    slug: 'nct-preparation',
    title: 'NCT Preparation',
    cardTitle: 'NCT Preparation',
    bookingService: 'NCT Repair',

    eyebrow: 'Professional Vehicle Inspection',
    heading: 'NCT Preparation and Repairs in Dublin',

    description:
      'Prepare your vehicle for its NCT with professional inspections and repairs to help identify potential issues before the test.',

    image: nctImg,
    imageAlt: 'Vehicle inspection and NCT preparation',

    introduction:
      'Preparing your vehicle before its NCT test can help identify issues that may lead to a failed inspection. A pre-NCT check helps assess important vehicle components and highlights repairs that may be needed.',

    problems: [
      {
        title: 'Dashboard Warning Lights',
        description:
          'Warning lights may indicate faults that need investigation before your vehicle undergoes its NCT.',
      },
      {
        title: 'Lighting and Visibility Issues',
        description:
          'Faulty bulbs, damaged lights, worn wipers or poor visibility can affect vehicle roadworthiness.',
      },
      {
        title: 'Brake and Tyre Concerns',
        description:
          'Worn tyres or braking issues should be checked to help ensure your vehicle meets safety requirements.',
      },
      {
        title: 'Suspension and Steering Issues',
        description:
          'Unusual noises, excessive movement or steering problems may indicate components requiring attention.',
      },
    ],

    benefits: [
      'Pre-NCT vehicle inspection',
      'Assessment of key safety components',
      'Identification of potential test issues',
      'Repair recommendations before your NCT',
    ],

    faqs: [
      {
        question: 'How early should I prepare my car for the NCT?',
        answer:
          'It is sensible to arrange a pre-NCT inspection ahead of your test date so there is time to assess and address any issues identified.',
      },
      {
        question: 'Does passing a pre-NCT inspection guarantee a pass?',
        answer:
          'No. A pre-NCT inspection can help identify potential problems, but only the official NCT test determines whether your vehicle passes.',
      },
      {
        question: 'Can you repair issues found during the inspection?',
        answer:
          'Any necessary repairs can be assessed and discussed with you after the inspection.',
      },
    ],
  },

  'tyre-services': {
    slug: 'tyre-services',
    title: 'Tyre Services',
    cardTitle: 'Tyres',
    bookingService: 'Tyre Service',

    eyebrow: 'Professional Tyre Services',
    heading: 'Professional Tyre Services in Dublin',

    description:
      'Professional tyre inspection, replacement and fitting to help maintain vehicle safety, handling and performance.',

    image: tyresImg,
    imageAlt: 'Car tyres and professional tyre service',

    introduction:
      'Your tyres are essential for vehicle safety, braking performance and road handling. Regular inspections help identify wear, damage and pressure issues before they become more serious.',

    problems: [
      {
        title: 'Worn Tyres',
        description:
          'Worn tread can reduce grip, particularly in wet conditions, and may affect vehicle safety.',
      },
      {
        title: 'Uneven Tyre Wear',
        description:
          'Uneven wear may indicate incorrect tyre pressure, wheel alignment issues or suspension problems.',
      },
      {
        title: 'Tyre Damage',
        description:
          'Cuts, cracks, bulges or punctures should be inspected to determine whether a tyre needs replacement.',
      },
      {
        title: 'Loss of Tyre Pressure',
        description:
          'Repeated pressure loss may indicate a puncture, valve issue or another problem requiring inspection.',
      },
    ],

    benefits: [
      'Tyre condition inspection',
      'Tyre replacement and fitting',
      'Assessment of tyre wear and damage',
      'Recommendations for suitable replacement tyres',
    ],

    faqs: [
      {
        question: 'When should I replace my tyres?',
        answer:
          'Tyres should be replaced when they reach the legal tread limit, show significant damage or are no longer safe for use.',
      },
      {
        question: 'Can uneven tyre wear indicate a problem?',
        answer:
          'Yes. Uneven wear can be associated with incorrect tyre pressure, wheel alignment or suspension issues.',
      },
      {
        question: 'Can you inspect a damaged tyre?',
        answer:
          'Yes. A tyre can be inspected to assess its condition and determine whether repair or replacement is appropriate.',
      },
    ],
  },
};

export default services;
