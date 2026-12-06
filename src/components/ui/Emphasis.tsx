/** Highlights selected headline words without italic styling. */
export function Emphasis({ text }: { text: string }) {
  const parts = text.split(/\*(.+?)\*/g);

  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <span key={index} className="not-italic text-accent">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}
