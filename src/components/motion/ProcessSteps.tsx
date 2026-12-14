import { processSteps } from "@/data/data";

export function ProcessSteps() {
  return (
    <div className="process-step-track">
      <ol>
        {processSteps.map(([title, copy], index) => (
          <li key={title}>
            <span>0{index + 1}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
