import { gearPath } from "../../utils/paths.js";

const CX = 24;
const CY = 24;

export default function Gear() {
  const teeth = gearPath(CX, CY, 10, 20, 15.2);

  return (
    <svg className="gear-rotor" viewBox="0 0 48 48" aria-hidden="true">
      <path
        d={teeth}
        fill="#120e09"
        stroke="#e6c98a"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      {Array.from({ length: 6 }, (_, index) => {
        const angle = (index / 6) * Math.PI * 2;
        const inner = 6.2;
        const outer = 11.4;
        return (
          <line
            key={index}
            x1={CX + Math.cos(angle) * inner}
            y1={CY + Math.sin(angle) * inner}
            x2={CX + Math.cos(angle) * outer}
            y2={CY + Math.sin(angle) * outer}
            stroke="#b8924a"
            strokeWidth="0.7"
          />
        );
      })}
      <circle cx={CX} cy={CY} r="5.2" fill="#0c0906" stroke="#d7b56a" strokeWidth="0.7" />
      <circle cx={CX} cy={CY} r="1.5" fill="#f6e4b4" />
    </svg>
  );
}
