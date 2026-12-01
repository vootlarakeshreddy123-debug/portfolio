interface Props {
  text: string;
  /** Split into characters instead of words. */
  chars?: boolean;
}

/**
 * Renders text in maskable pieces for animation. Screen readers get the original
 * string once; the visual copy is hidden from them.
 */
export function SplitText({ text, chars = false }: Props) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {chars
          ? Array.from(text).map((c, i) => (
              <span className="char" key={`${c}-${i}`}>{c}</span>
            ))
          : text.split(' ').map((word, i) => (
              <span key={`${word}-${i}`}>
                <span className="word"><span className="word__inner">{word}</span></span>{' '}
              </span>
            ))}
      </span>
    </>
  );
}
