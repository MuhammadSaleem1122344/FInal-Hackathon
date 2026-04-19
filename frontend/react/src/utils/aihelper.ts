export function getCategory(text) {
  const t = text.toLowerCase();
  if (t.includes("react") || t.includes("hooks")) return "Frontend";
  if (t.includes("css") || t.includes("ui") || t.includes("design")) return "UI/UX";
  if (t.includes("javascript") || t.includes("logic")) return "JavaScript";
  if (t.includes("backend") || t.includes("api")) return "Backend";
  return "General";
}

export function getTags(text) {
  const t = text.toLowerCase();
  const tags = [];
  if (t.includes("react")) tags.push("React");
  if (t.includes("hooks")) tags.push("Hooks");
  if (t.includes("css")) tags.push("CSS");
  if (t.includes("mobile")) tags.push("Responsive");
  if (t.includes("api")) tags.push("API");
  return tags.length ? tags : ["General"];
}

export function getSuggestion(text) {
  const category = getCategory(text);
  const tags = getTags(text).join(", ");
  return { category, tags };
}