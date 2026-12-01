const words = ['Python', 'Machine Learning', 'React', 'FastAPI', 'TypeScript', 'MySQL'];
const more = ['Supabase', 'PostgreSQL', 'Playwright', 'Node.js', 'Tailwind CSS', 'Express'];

/** A single line of large type that slides as the page scrolls. Decorative: the same items are listed above. */
export function TechBand() {
  return (
    <div className="band" aria-hidden="true">
      <p className="band__track" data-drift>
        {words.map((word) => <span key={word}>{word}</span>)}
      </p>
      <p className="band__track band__track--outline" data-drift="reverse">
        {more.map((word) => <span key={word}>{word}</span>)}
      </p>
    </div>
  );
}
