function sanitiseInput(input) {
  if (typeof input !== "string") return "";

  return input
    .replace(/[<>'"]/g, "")
    .replace(/script/gi, "")
    .slice(0, 500)
    .trim();
}

export { sanitiseInput };