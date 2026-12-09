import React from "react";

/**
 * Renders *word* markers as the original italic accent span.
 * Anything without a matched pair is left as literal text.
 */
export function renderAccent(text: string): React.ReactNode {
  return text.split(/(\*[^*]+\*)/g).map((part, index) => {
    if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) {
      return (
        <span key={index} className="serif-italic">
          {part.slice(1, -1)}
        </span>
      );
    }
    return part;
  });
}
