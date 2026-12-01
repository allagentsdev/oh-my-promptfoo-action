export function check(output) {
  const pass = output === "hello from the caller";
  return { pass, score: Number(pass), reason: "Package assertion ran" };
}
