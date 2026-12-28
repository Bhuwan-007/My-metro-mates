const STEPS = [
  {
    title: "Set your route",
    text: "Home, college and time",
    // Two stations joined by a wobbly line
    drawing: (
      <>
        <circle cx="14" cy="46" r="6" />
        <circle cx="50" cy="16" r="6" fill="currentColor" />
        <path d="M20 44c12-2 2-16 14-18 6-1 8-2 11-6" strokeDasharray="5 4" />
      </>
    ),
  },
  {
    title: "Find a mate",
    text: "See who shares it",
    // Two stickmen waving
    drawing: (
      <>
        <circle cx="19" cy="17" r="6" />
        <path d="M19 23v18M19 41l-6 13M19 41l6 13M19 30l-9 6M19 30l9-7" />
        <circle cx="46" cy="17" r="6" />
        <path d="M46 23v18M46 41l-6 13M46 41l6 13M46 30l-9-7M46 30l9 6" />
      </>
    ),
  },
  {
    title: "Ride together",
    text: "No more boring trips",
    // A metro coach with two heads in the windows
    drawing: (
      <>
        <path d="M8 14c0-3 2-5 5-5h38c3 0 5 2 5 5v29c0 3-2 5-5 5H13c-3 0-5-2-5-5z" />
        <path d="M14 17h15v14H14zM35 17h15v14H35z" />
        <circle cx="21.5" cy="26" r="3.5" />
        <circle cx="42.5" cy="26" r="3.5" />
        <path d="M16 40h4M44 40h4M20 48l-5 8M44 48l5 8M17 53h30" />
      </>
    ),
  },
];

export default function HowItWorks() {
  return (
    <ol className="mt-12 grid grid-cols-3 gap-3 text-center">
      {STEPS.map((step) => (
        <li key={step.title}>
          <svg
            viewBox="0 0 64 64"
            className="w-16 h-16 mx-auto mb-2"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {step.drawing}
          </svg>
          <p className="font-hand text-base leading-tight">{step.title}</p>
          <p className="text-xs mt-1 text-slate-600 dark:text-slate-300">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
