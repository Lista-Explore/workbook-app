import { describe, it, expect, vi } from "vitest";
import { renderTextEditor } from "../../builder/src/ui/text-editor.js";
import { FIT_CONTENT_ELEMENTS } from "../../builder/src/ui/fit-content-elements.js";

describe("builder text editor", () => {
  it("exposes the PDF-safe FIT content element catalogue", () => {
    expect(FIT_CONTENT_ELEMENTS.length).toBeGreaterThanOrEqual(22);
    expect(FIT_CONTENT_ELEMENTS.map(({ label }) => label)).toEqual(expect.arrayContaining([
      "FIT headings",
      "FIT normal text",
      "FIT text highlights",
      "FIT image",
      "FIT image figure",
      "FIT hyperlink",
    ]));
    expect(FIT_CONTENT_ELEMENTS.map((element) => element.label)).toContain("FIT reflection banner");
    expect(FIT_CONTENT_ELEMENTS.map((element) => element.label)).toContain("FIT weekly topic layout");
    FIT_CONTENT_ELEMENTS.forEach(({ html }) => {
      expect(html).not.toMatch(/<\/?(iframe|script|button|input)\b/i);
    });
  });

  it("renders checklist option text as a compact editor, not a nested workbook field", () => {
    const editor = renderTextEditor(
      { text: "Plan", textHtml: "<h2>Plan</h2><p>Review</p>" },
      "text",
      "builder-checklist-item-input",
      "Item 1",
      vi.fn()
    );

    expect(editor.classList.contains("builder-text-editor")).toBe(true);
    expect(editor.classList.contains("wb-field")).toBe(false);
    expect(editor.querySelector(":scope > .wb-field-label")).toBe(null);
    expect(editor.querySelector(":scope > .wb-field-error")).toBe(null);
    expect(editor.querySelector(":scope > .wb-rich-text-toolbar")).not.toBe(null);
    expect(editor.querySelector(":scope > .wb-rich-text-input")).not.toBe(null);
    expect(editor.querySelector(".builder-checklist-item-input h2").textContent).toBe("Plan");
  });
});
