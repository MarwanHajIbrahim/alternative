const technologies = [
  "KNX", "Loxone", "Control4", "Home Assistant", "Shelly",
  "Apple Home", "Google Home", "1Home", "Philips Hue"
];

export default function Technologies() {
  return (
    <section id="technologie" className="ls-section" aria-labelledby="technologies-title">
      <div id="systemy" className="ls-container">
        <h2 id="technologies-title">Technologie, które <em>integrujemy.</em></h2>
        <div className="tech-window">
          <div className="tech-belt">
            {[false, true].map(duplicate => (
              <ul key={String(duplicate)} className="tech-track" aria-hidden={duplicate || undefined}
                aria-label={duplicate ? undefined : "Integrowane technologie"}>
                {technologies.map(name => <li key={name}>{name}</li>)}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
