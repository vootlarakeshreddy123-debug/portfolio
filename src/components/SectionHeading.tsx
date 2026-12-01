import { SplitText } from './SplitText';

interface Props {
  id: string;
  title: string;
  number?: string;
  intro?: string;
}

export function SectionHeading({ id, title, number, intro }: Props) {
  return (
    <header className="heading">
      <h2 id={id} className="heading__title" data-reveal="lines">
        <SplitText text={number ? `${number}. ${title}` : title} />
      </h2>
      {intro && (
        <p className="heading__intro" data-reveal="words">
          <SplitText text={intro} />
        </p>
      )}
    </header>
  );
}
