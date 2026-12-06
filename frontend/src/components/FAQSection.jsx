import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import '../pages/FAQ.css';

const FAQ_CATEGORIES = [
  {
    name: 'Bookings',
    questions: [
      {
        question: 'How do I book a service?',
        answer:
          'You can request an appointment through our online booking page. Select the service you need, choose your preferred date and time, and submit your request.',
      },
      {
        question: 'Is my appointment confirmed immediately?',
        answer:
          'Submitting an online booking creates an appointment request. Please wait for confirmation from our team before assuming your appointment is confirmed.',
      },
      {
        question: 'Can I change or cancel my appointment?',
        answer:
          'Please contact our team as soon as possible if you need to change or cancel an appointment. We will help you discuss the available options.',
      },
    ],
  },
  {
    name: 'Services',
    questions: [
      {
        question: 'What services does Expert Automotive provide?',
        answer:
          'Our listed services include oil changes, brake repairs, engine diagnostics, wheel alignment, NCT repairs and tyre services.',
      },
      {
        question: 'Can I ask for help if I am unsure what my car needs?',
        answer:
          'Yes. Contact our team and describe the symptoms or concerns with your vehicle. We can help you identify the appropriate next step.',
      },
      {
        question: 'Do you carry out engine diagnostics?',
        answer:
          'Yes. Engine diagnostics is one of our listed services. Contact us if you would like to discuss a diagnostic appointment.',
      },
    ],
  },
  {
    name: 'Pricing & Payments',
    questions: [
      {
        question: 'How much will my vehicle repair cost?',
        answer:
          'The cost depends on the vehicle, the service required and the work identified. Contact us with details of your vehicle and the issue so we can discuss the next steps.',
      },
      {
        question: 'Can I request a price estimate before booking?',
        answer:
          'Yes. Get in touch with details about your vehicle and the service you need. Any estimate may depend on an inspection and confirmation of the required work.',
      },
    ],
  },
  {
    name: 'Vehicle Care',
    questions: [
      {
        question: 'What information should I provide when booking?',
        answer:
          'Please provide accurate vehicle and contact details, select the service you need, and include any useful information about the issue in the booking notes.',
      },
      {
        question: 'What should I do if my vehicle has a warning light?',
        answer:
          'If a warning light appears, consult your vehicle handbook. If the warning indicates a serious problem or the vehicle feels unsafe, stop driving when safe to do so and seek professional assistance.',
      },
    ],
  },
  {
    name: 'Contact',
    questions: [
      {
        question: 'Where is Expert Automotive located?',
        answer:
          'You can find us at 59B Dorset Street Lower, Phibsborough, Dublin 1, D01 C5R3, Ireland.',
      },
      {
        question: 'What are your opening hours?',
        answer:
          'Monday to Thursday: 8 a.m. – 5 p.m. Friday: 9 a.m. – 5 p.m. Saturday: 9 a.m. – 1 p.m. Sunday: Closed.',
      },
      {
        question: 'How can I contact the team?',
        answer:
          'You can call us on 087 711 3822 or email contact@expertautomotive.com. You can also use our Contact page.',
      },
    ],
  },
];

function FAQSection() {
  const [activeCategory, setActiveCategory] = useState('Bookings');
  const [openQuestion, setOpenQuestion] = useState(null);

  const selectedCategory = FAQ_CATEGORIES.find(
    (category) => category.name === activeCategory,
  );

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setOpenQuestion(null);
  };

  return (
      <section className="faq-content">
        <div className="faq-container">
          <div className="faq-intro">
            <span className="faq-eyebrow">HOW CAN WE HELP?</span>
            <h2>Everything you need to know</h2>
            <p>
              Browse the topics below to find the information you are looking
              for.
            </p>
          </div>

          <div className="faq-layout">
            <nav className="faq-categories" aria-label="FAQ categories">
              {FAQ_CATEGORIES.map((category) => (
                <button
                  key={category.name}
                  type="button"
                  className={`faq-category${activeCategory === category.name ? ' faq-category--active' : ''}`}
                  onClick={() => handleCategoryChange(category.name)}
                  aria-pressed={activeCategory === category.name}
                >
                  {category.name}
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              ))}
            </nav>

            <div className="faq-questions">
              <h3>{selectedCategory.name}</h3>

              {selectedCategory.questions.map((item, index) => {
                const isOpen = openQuestion === index;
                const answerId = `faq-answer-${activeCategory
                  .toLowerCase()
                  .replaceAll(' ', '-')}-${index}`;

                return (
                  <article
                    className={`faq-item${isOpen ? ' faq-item--open' : ''}`}
                    key={item.question}
                  >
                    <h4>
                      <button
                        type="button"
                        className="faq-question"
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() =>
                          setOpenQuestion(isOpen ? null : index)
                        }
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          size={20}
                          className="faq-chevron"
                          aria-hidden="true"
                        />
                      </button>
                    </h4>

                    {isOpen && (
                      <div className="faq-answer" id={answerId}>
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
  );
}

export default FAQSection;
