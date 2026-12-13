export default function TrustMarquee() {
  const item = (text, key) => (
    <div className="marquee-item" key={key}>
      <div className="logo-stub"></div>
      <div className="logo-stub"></div>
      <div className="logo-stub"></div>
      <div className="logo-stub"></div>
      <span className="trust-text">{text}</span>
    </div>
  );

  return (
    <div className="trust-strip">
      <div className="marquee-track" id="mq">
        {item('250+ brands worldwide', 1)}
        {item('trusted globally', 2)}
        {item('250+ brands worldwide', 3)}
        {item('trusted globally', 4)}
      </div>
    </div>
  );
}
