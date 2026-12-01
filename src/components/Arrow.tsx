const paths = {
  right: 'M3 12h17M14 5l7 7-7 7',
  down: 'M12 3v17M5 14l7 7 7-7',
  out: 'M6 18 18 6M8 6h10v10',
};

export function Arrow({ direction = 'right' }: { direction?: keyof typeof paths }) {
  return (
    <svg className="arrow" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false">
      <path d={paths[direction]} fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
