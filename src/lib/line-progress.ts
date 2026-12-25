/** How far across a textarea the cursor is, from 0 at the left to 1. */
export function getLineProgress(textarea: HTMLTextAreaElement) {
  // A textarea doesn't tell where its text wraps, so measure a hidden copy.
  const { font, letterSpacing, padding } = getComputedStyle(textarea);
  const copy = document.createElement("div");
  Object.assign(copy.style, {
    position: "fixed",
    visibility: "hidden",
    width: `${textarea.clientWidth}px`,
    boxSizing: "border-box",
    whiteSpace: "pre-wrap",
    overflowWrap: "break-word",
    font,
    letterSpacing,
    padding,
  });
  const cursor = document.createElement("span");
  cursor.textContent = "\u200b";
  copy.append(textarea.value.slice(0, textarea.selectionEnd), cursor);

  document.body.append(copy);
  const progress = cursor.offsetLeft / textarea.clientWidth;
  copy.remove();
  return progress;
}
