import * as React from "react";

/**
 * Parse markdown text and render bold (**text**) as <strong> elements
 */
export function parseMarkdown(text: string): React.ReactNode {
  if (!text) return null;

  // Split by **bold** pattern
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      // Extract the text between ** **
      const boldText = part.slice(2, -2);
      return <strong key={index}>{boldText}</strong>;
    }
    return part;
  });
}

/**
 * Parse markdown with support for bold and newlines
 */
export function parseMarkdownWithNewlines(text: string): React.ReactNode {
  if (!text) return null;

  // Split by newlines first
  const lines = text.split("\n");

  return lines.map((line, lineIndex) => (
    <React.Fragment key={lineIndex}>
      {parseMarkdown(line)}
      {lineIndex < lines.length - 1 && <br />}
    </React.Fragment>
  ));
}
