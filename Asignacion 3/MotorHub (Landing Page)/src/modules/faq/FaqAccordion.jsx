import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqData } from '../../config/faqData';
import './FaqAccordion.css';

const FaqAccordion = () => {
  const [activeId, setActiveId] = useState(null);

  const toggleAccordion = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section id="faq" className="faq">
      <div className="faq__container">
        <div className="faq__header">
          <h2 className="faq__title">Preguntas Frecuentes</h2>
          <p className="faq__subtitle">
            Resolvemos tus dudas para que compres con confianza
          </p>
        </div>

        <div className="faq__list">
          {faqData.map((item) => (
            <div 
              key={item.id} 
              className={`faq__item ${activeId === item.id ? 'active' : ''}`}
            >
              <button
                className="faq__question"
                onClick={() => toggleAccordion(item.id)}
              >
                <span>{item.question}</span>
                <ChevronDown size={20} className="faq__icon" />
              </button>
              <div 
                className="faq__answer"
                style={{ 
                  maxHeight: activeId === item.id ? '300px' : '0' 
                }}
              >
                <p className="faq__answer-content">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqAccordion;
