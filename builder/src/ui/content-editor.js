import { repairContentHtmlSpacing, sanitizeContent } from "../../../src/fields/content.js";
import { FIT_CONTENT_ELEMENTS } from "./fit-content-elements.js";

const editors = new Set();
const EDITOR_BUTTONS = [
  ["undo", "redo"],
  ["fontSize", "formatBlock"],
  ["bold", "italic", "underline", "strike", "subscript", "superscript"],
  ["fontColor", "hiliteColor", "textStyle", "removeFormat"],
  ["align", "list", "outdent", "indent", "lineHeight", "paragraphStyle", "blockquote"],
  ["table", "link", "image", "horizontalRule"],
  ["fullScreen", "showBlocks"],
];

const MIN_COLUMN_PERCENT = 5;
// Make the divider easy to grab. SunEditor adds padding and nested elements
// inside cells, so a narrow 5px edge is effectively invisible to users.
const RESIZE_EDGE_PX = 12;

// A row is resizable only if it's a plain grid row (no merged cells) and
// matches the column count of the table's reference row.
function plainRow(row) {
  return row && [...row.cells].every((cell) => cell.colSpan === 1 && cell.rowSpan === 1);
}

function referenceRow(table) {
  return [...table.rows].find(plainRow);
}

function resizeTarget(event, wysiwyg) {
  const cell = event.target.closest?.("td, th");
  if (!cell || !wysiwyg.contains(cell)) return null;
  const row = cell.parentElement;
  const table = row.closest("table");
  const reference = table && referenceRow(table);
  if (!reference || !plainRow(row) || row.cells.length !== reference.cells.length) return null;
  const index = cell.cellIndex;
  if (index >= row.cells.length - 1) return null;
  const bounds = cell.getBoundingClientRect();
  const nearRight = bounds.right - event.clientX <= RESIZE_EDGE_PX;
  const nearLeft = event.clientX - bounds.left <= RESIZE_EDGE_PX;
  if (!nearRight && !nearLeft) return null;
  // A divider belongs to the column on its left. When the pointer is over
  // the left edge of a cell, resize the divider immediately before it.
  const targetIndex = nearLeft && index > 0 ? index - 1 : index;
  if (targetIndex >= row.cells.length - 1) return null;
  return { table, reference, index: targetIndex };
}

// Drag a column border in any table in the content editor to resize the two
// columns either side of it. Widths are written as percentages onto the
// cells, so they're saved with the content's HTML.
function enableTableColumnResize(wysiwyg, onChange) {
  let resizeActive = false;
  let skipObserverSync = false;
  wysiwyg.addEventListener("mousemove", (event) => {
    if (event.buttons) return;
    wysiwyg.style.cursor = resizeTarget(event, wysiwyg) ? "col-resize" : "";
  });
  const startResize = (event) => {
    const target = resizeTarget(event, wysiwyg);
    if (!target) return;
    event.preventDefault();
    event.stopPropagation();
    resizeActive = true;
    const { table, reference, index } = target;
    const tableWidth = table.getBoundingClientRect().width || 1;
    const widths = [...reference.cells].map((cell) => (cell.getBoundingClientRect().width / tableWidth) * 100);
    const startLeft = widths[index];
    const startRight = widths[index + 1];
    const startX = event.clientX;
    const rows = [...table.rows].filter((row) => plainRow(row) && row.cells.length === widths.length);
    table.style.tableLayout = "fixed";
    table.style.width = "100%";
    const apply = () => {
      let colgroup = table.querySelector(":scope > colgroup");
      if (!colgroup) {
        colgroup = document.createElement("colgroup");
        table.insertBefore(colgroup, table.firstChild);
      }
      while (colgroup.children.length < widths.length) colgroup.appendChild(document.createElement("col"));
      [...colgroup.children].slice(widths.length).forEach((col) => col.remove());
      widths.forEach((width, i) => {
        const value = `${width.toFixed(2)}%`;
        colgroup.children[i].style.width = value;
        rows.forEach((row) => { row.cells[i].style.width = value; });
      });
    };
    apply();
    const onMove = (moveEvent) => {
      const delta = ((moveEvent.clientX - startX) / tableWidth) * 100;
      const shift = Math.min(Math.max(delta, MIN_COLUMN_PERCENT - startLeft), startRight - MIN_COLUMN_PERCENT);
      widths[index] = startLeft + shift;
      widths[index + 1] = startRight - shift;
      apply();
    };
    const onUp = () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
      // SunEditor may not emit a mutation for the final pointer position.
      // Explicitly commit the DOM-backed widths so BuilderState, autosave,
      // preview, and published HTML all receive the resized table.
      // SunEditor.getContents() can return its normalized internal snapshot
      // and omit styles written directly during a pointer drag. Commit the
      // actual edited DOM so widths reach BuilderState and generated HTML.
      skipObserverSync = true;
      onChange?.(wysiwyg.innerHTML);
      resizeActive = false;
    };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", onUp);
  };
  wysiwyg.addEventListener("pointerdown", startResize, true);
}

export function destroyContentEditors() {
  for (const { editor, observer } of editors) {
    observer.disconnect();
    editor.destroy();
  }
  editors.clear();
}

function createEditor(textarea, field, onChange, { height = "260px", minHeight = "180px" } = {}) {
  const editor = window.SUNEDITOR.create(textarea, {
    width: "100%",
    height,
    minHeight,
    stickyToolbar: -1,
    defaultStyle: "font-family: var(--font-family, 'DM Sans', sans-serif); font-size: 16px; color: var(--savanna-fit-primary);",
    paragraphStyles: [
      { name: 'AI Prompt', class: '__se__savanna-prompt' },
      { name: 'Important to Remember', class: '__se__savanna-important' },
    ],
    textStyles: [
      { name: "Dev's Example", class: '__se__savanna-dev', tag: 'span' },
      { name: "Clara's Example", class: '__se__savanna-clara', tag: 'span' },
      { name: 'Worth Knowing', class: '__se__savanna-worth', tag: 'span' },
      { name: 'Important to Remember', class: '__se__savanna-remember', tag: 'span' },
      { name: 'FIT Tertiary Bold', class: 'bold-tertiary', tag: 'span' },
      { name: 'FIT Accent Bold', class: 'bold-accent', tag: 'span' },
      { name: 'FIT Secondary Bold', class: 'bold-secondary', tag: 'span' },
    ],
    fontSize: [8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 72],
    formats: ["p", "div", "blockquote", "h1", "h2", "h3", "h4", "h5", "h6", "pre"],
    buttonList: EDITOR_BUTTONS,
    imageFileInput: false,
    imageUrlInput: true,
  });
  let lastHtml = "";
  let suppressSync = false;
  let resizeActive = false;
  let skipObserverSync = false;
  const sync = (html = editor.getContents()) => {
    const clean = repairContentHtmlSpacing(html, { format: true });
    if (clean === lastHtml) return;
    lastHtml = clean;
    onChange(clean);
  };
  const syncFromDom = () => {
    skipObserverSync = true;
    sync(editor.core.context.element.wysiwyg.innerHTML);
  };
  const initialHtml = repairContentHtmlSpacing(field.html);
  editor.setContents(initialHtml);
  // SunEditor normalizes colgroups away during setContents(). Restore the
  // saved DOM snapshot so persisted column widths are visible in the Builder
  // itself after reload, not only in generated HTML/preview.
  if (initialHtml.includes("<colgroup") || initialHtml.includes("class=") || initialHtml.includes("<details") || initialHtml.includes("<h>")) {
    suppressSync = true;
    editor.core.context.element.wysiwyg.innerHTML = initialHtml;
    lastHtml = initialHtml;
    queueMicrotask(() => { suppressSync = false; });
  }
  if (!lastHtml) lastHtml = repairContentHtmlSpacing(editor.getContents());
  editor.onChange = sync;
  editor.core.context.element.wysiwyg.setAttribute("aria-label", "Content text");
  enableTableColumnResize(editor.core.context.element.wysiwyg, sync);
  const observer = new MutationObserver(() => queueMicrotask(() => {
    if (!suppressSync && !resizeActive && !skipObserverSync) sync();
    skipObserverSync = false;
  }));
  observer.observe(editor.core.context.element.wysiwyg, {
    attributes: true,
    childList: true,
    characterData: true,
    subtree: true,
  });
  editors.add({ editor, observer });
  return { editor, observer, sync, syncFromDom };
}

function destroyEditor(instance) {
  if (!instance) return;
  instance.observer.disconnect();
  instance.editor.destroy();
  editors.delete(instance);
}

function openExpandedEditor(field, onChange, onClose) {
  const dialog = document.createElement("dialog");
  dialog.className = "builder-content-expand-dialog";
  dialog.innerHTML = `
    <div class="builder-content-expand-header">
      <h2>Edit content</h2>
      <button type="button" class="builder-content-expand-close">Close</button>
    </div>
    <div class="builder-content-expand-body"></div>
  `;
  const body = dialog.querySelector(".builder-content-expand-body");
  const textarea = document.createElement("textarea");
  textarea.setAttribute("aria-label", "Expanded content");
  body.appendChild(textarea);
  document.body.appendChild(dialog);

  let instance = null;
  const close = () => dialog.close();
  dialog.querySelector(".builder-content-expand-close").addEventListener("click", close);
  dialog.addEventListener("close", () => {
    instance?.sync();
    const clean = instance ? repairContentHtmlSpacing(instance.editor.getContents()) : repairContentHtmlSpacing(field.html);
    destroyEditor(instance);
    dialog.remove();
    onClose?.(clean);
  });
  dialog.showModal();
  instance = createEditor(textarea, field, onChange, { height: "62vh", minHeight: "420px" });
}

export function renderContentEditor(field, onChange) {
  const wrap = document.createElement("div");
  wrap.className = "builder-content-editor";

  const toolbar = document.createElement("div");
  toolbar.className = "builder-content-editor-actions";
  const fitSelect = document.createElement("select");
  fitSelect.className = "builder-fit-element-select";
  fitSelect.setAttribute("aria-label", "Insert FIT content element");
  const fitPlaceholder = document.createElement("option");
  fitPlaceholder.value = "";
  fitPlaceholder.textContent = "Insert FIT element";
  fitSelect.appendChild(fitPlaceholder);
  FIT_CONTENT_ELEMENTS.forEach(({ label }) => {
    const option = document.createElement("option");
    option.value = label;
    option.textContent = label;
    fitSelect.appendChild(option);
  });
  const expandBtn = document.createElement("button");
  expandBtn.type = "button";
  expandBtn.className = "builder-content-expand-btn";
  expandBtn.textContent = "Expand editor";
  let inlineInstance = null;
  expandBtn.addEventListener("click", () => openExpandedEditor(field, onChange, (html) => {
    if (!inlineInstance) return;
    inlineInstance.editor.setContents(repairContentHtmlSpacing(html));
    inlineInstance.sync();
  }));
  toolbar.appendChild(expandBtn);
  toolbar.appendChild(fitSelect);
  wrap.appendChild(toolbar);

  const textarea = document.createElement("textarea");
  textarea.setAttribute("aria-label", "Content");
  wrap.append(textarea);
  // The field row is assembled off-DOM. SunEditor needs a connected host.
  queueMicrotask(() => {
    if (!wrap.isConnected) return;
    inlineInstance = createEditor(textarea, field, onChange);
    fitSelect.addEventListener("change", () => {
      const element = FIT_CONTENT_ELEMENTS.find(({ label }) => label === fitSelect.value);
      if (!element || !inlineInstance) return;
      const wysiwyg = inlineInstance.editor.core.context.element.wysiwyg;
      wysiwyg.insertAdjacentHTML("beforeend", element.html);
      inlineInstance.syncFromDom();
      fitSelect.value = "";
    });
  });
  return wrap;
}
