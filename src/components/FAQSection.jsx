import { useState } from 'react';
import { useReveal } from '../hooks';
import { faqItems, CALENDLY_URL } from '../data/content';

export default function FAQSection() {
  const [leftRef, leftIn] = useReveal();
  const [rightRef, rightIn] = useReveal();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq" id="faq">
      <div className="sw">
        <div className="faqin">
          <div ref={leftRef} className={`rl${leftIn ? ' in' : ''}`}>
            <span className="stag">FAQ</span>
            <h2 className="faqside">Questions<br />You Might<br />Have</h2>
            <p className="faqside" style={{ marginTop: 16 }}>
              Still unsure? Book a free 30-min strategy call and we'll answer everything live.
            </p>
            <a href={CALENDLY_URL} className="cbtn" style={{ marginTop: 32, width: 'fit-content' }}>
              Book A Call <span className="cbtn-arr">↗</span>
            </a>
          </div>
          <div ref={rightRef} className={`fql rr${rightIn ? ' in' : ''}`}>
            {faqItems.map((item, i) => (
              <div className={`fi${openIndex === i ? ' on' : ''}`} key={i}>
                <div className="fq" onClick={() => setOpenIndex(openIndex === i ? -1 : i)}>
                  <span>{item.q}</span>
                  <span className="ficon">+</span>
                </div>
                <div className="fa">{item.a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
