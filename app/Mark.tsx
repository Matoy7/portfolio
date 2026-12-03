/** Renders `text` with the first occurrence of `word` in an accent colour (title emphasis). */
export default function Mark({ text, word, color }: { text: string; word: string; color: string }) {
  const i = text.indexOf(word);
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span style={{ color }}>{word}</span>
      {text.slice(i + word.length)}
    </>
  );
}
