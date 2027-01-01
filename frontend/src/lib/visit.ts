const memory = new Map<string, string>();

export function recall(key: string) {
  try {
    return sessionStorage.getItem("portfolio." + key) ?? memory.get(key);
  } catch {
    return memory.get(key);
  }
}

export function remember(key: string, value = "1") {
  memory.set(key, value);
  try {
    sessionStorage.setItem("portfolio." + key, value);
  } catch {
    // The in-memory fallback keeps interactions working when storage is disabled.
  }
}

export function observe(action: "deduction" | "copy") {
  window.dispatchEvent(new CustomEvent("portfolio:observe", { detail: action }));
}

export function recordInterest(topic: "AI" | "Commerce") {
  remember("interest", topic);
  window.dispatchEvent(new Event("portfolio:interest"));
}
