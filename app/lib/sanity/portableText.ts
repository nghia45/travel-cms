// Utility to convert Portable Text to plain text

export function portableTextToPlainText(blocks: any[]): string {
  if (!blocks || !Array.isArray(blocks)) return "";

  return blocks
    .map((block) => {
      if (block._type === "block" && block.children) {
        return block.children
          .map((child: any) => {
            if (child._type === "span") {
              return child.text || "";
            }
            return "";
          })
          .join("");
      }
      // Handle images or other types
      if (block._type === "image") {
        return ""; // Images don't contribute to text content
      }
      return "";
    })
    .join("\n\n")
    .trim();
}

