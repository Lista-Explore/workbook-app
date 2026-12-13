import { readFile } from "node:fs/promises";

const files = {
  publisher: "builder/src/ui/publish-panel.js",
  runtimeStyles: "src/styles.css",
  serializer: "builder/src/ui/html-serializer.js",
};

const sources = Object.fromEntries(
  await Promise.all(Object.entries(files).map(async ([name, path]) => [name, await readFile(path, "utf8")]))
);

const failures = [];
const explicitColour = /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i;
const legacyToken = /var\(--color-/;

const publisher = sources.publisher;
const wrapperStart = publisher.indexOf("export function wrapLmsWorkbookHtml");
const wrapper = wrapperStart >= 0 ? publisher.slice(wrapperStart) : "";
if (!wrapper) failures.push(`${files.publisher}: wrapLmsWorkbookHtml was not found`);
if (explicitColour.test(wrapper)) failures.push(`${files.publisher}: published wrapper contains an explicit colour`);
if (legacyToken.test(wrapper)) failures.push(`${files.publisher}: published wrapper contains a legacy --color-* token`);
if (!/var\(--savanna-fit-[a-z0-9-]+\)/.test(wrapper)) failures.push(`${files.publisher}: published wrapper has no savanna-fit colour token`);

const runtime = sources.runtimeStyles;
const richContentStart = runtime.indexOf("/* Rich content is shared");
const richContentEnd = runtime.indexOf("/* Rich text answer field */");
const richContent = richContentStart >= 0 && richContentEnd > richContentStart
  ? runtime.slice(richContentStart, richContentEnd)
  : "";
if (!richContent) failures.push(`${files.runtimeStyles}: rich-content block was not found`);
if (explicitColour.test(richContent)) failures.push(`${files.runtimeStyles}: LMS rich-content styles contain an explicit colour`);
if (legacyToken.test(richContent)) failures.push(`${files.runtimeStyles}: LMS rich-content styles contain a legacy --color-* token`);

if (!/split\("\\n"\)\.filter\(\(line\) => line\.trim\(\)\)/.test(sources.serializer)) {
  failures.push(`${files.serializer}: serializer does not remove empty output lines`);
}

if (failures.length) {
  console.error("LMS output contract failed:");
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log("LMS output contract passed.");
