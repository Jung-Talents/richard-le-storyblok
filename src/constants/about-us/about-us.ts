export const SECTION_TITLE = ["Our story", "My journey"];

// Added this code to use the shared component with services page
export const HEADINGS = SECTION_TITLE.map(
  (heading) =>
    ({
      href: `#${heading.replace(/\s+/g, "-").toLowerCase()}`,
      label: heading,
    } as const)
);
