import { createWrapper, createLabel, createErrorSlot, applyCommonInputAttrs } from "./field-helpers.js";

export const dropdown = {
  render(field, value) {
    const select = document.createElement("select");
    applyCommonInputAttrs(select, field);

    const blank = document.createElement("option");
    blank.value = "";
    blank.textContent = field.placeholder || "Select...";
    select.appendChild(blank);

    for (const option of field.options || []) {
      const opt = document.createElement("option");
      opt.value = option;
      opt.textContent = option;
      select.appendChild(opt);
    }
    if (value != null) select.value = value;

    const wrapper = createWrapper(field);
    const label = createLabel(field, field.id);
    if (label) wrapper.appendChild(label);
    wrapper.appendChild(select);
    wrapper.appendChild(createErrorSlot(field));
    return wrapper;
  },
  getValue(wrapper) {
    return wrapper.querySelector("select").value;
  },
  setValue(wrapper, value) {
    const select = wrapper.querySelector("select");
    const candidate = typeof value === "string" ? value : "";
    select.value = [...select.options].some((option) => option.value === candidate) ? candidate : "";
  },
  validate(field, value) {
    if (field.required && !value) {
      return "Please select an option.";
    }
    return true;
  },
};
