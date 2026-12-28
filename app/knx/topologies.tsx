const layouts = [
  {
    name: "Linia",
    description: "Jeden przewód przechodzi kolejno przez urządzenia, na przykład przez przyciski wzdłuż korytarza.",
    path: "M24 64H226",
    nodes: [[70,64], [122,64], [174,64], [226,64]]
  },
  {
    name: "Gwiazda",
    description: "Z jednego punktu rozchodzą się osobne odcinki przewodu, na przykład do czterech pokoi przy holu.",
    path: "M24 64H120L78 25 M120 64L176 25 M120 64L176 103 M120 64L78 103",
    nodes: [[78,25], [176,25], [176,103], [78,103]]
  },
  {
    name: "Drzewo",
    description: "Od głównego przewodu odchodzą gałęzie, które mogą się dalej dzielić, na przykład w każdym skrzydle domu.",
    path: "M24 64H82V40H144V20H216 M144 40V61H216 M82 64V94H144V80H216 M144 94V108H216",
    nodes: [[216,20], [216,61], [216,80], [216,108]]
  }
];

export default function KnxTopologies() {
  return (
    <div className="knx-topologies">
      {layouts.map(({ name, description, path, nodes }) => (
        <figure key={name}>
          <svg viewBox="0 0 250 128" role="img" aria-label={`Przebieg magistrali w układzie: ${name.toLowerCase()}`}>
            <path d={path} fill="none" stroke="#688572" strokeWidth="3" strokeLinejoin="round" />
            <rect x="17" y="57" width="14" height="14" rx="3" fill="#304e40"/>
            {nodes.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5.5" fill="#faf7ef" stroke="#476653" strokeWidth="2.5"/>)}
          </svg>
          <figcaption><h3>{name}</h3><p>{description}</p></figcaption>
        </figure>
      ))}
    </div>
  );
}
