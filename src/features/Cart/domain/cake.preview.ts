/** Splits cake wording into short lines that fit on top of the preview cake. */
export function wrapWording(text: string, perLine = 16): string[] {
  const lines: string[] = [];
  for (let word of text.trim().split(/\s+/).filter(Boolean)) {
    // A word longer than a line is cut into pieces.
    while (word.length > perLine) {
      lines.push(word.slice(0, perLine));
      word = word.slice(perLine);
    }
    const last = lines.at(-1);
    if (last !== undefined && last.length + 1 + word.length <= perLine) {
      lines[lines.length - 1] = `${last} ${word}`;
    } else if (word) {
      lines.push(word);
    }
  }
  return lines;
}
