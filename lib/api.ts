import { FormTemplate } from "./types";

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");

function apiBase() {
  return `${API_URL}/api`;
}

export async function getPublicForm(id: string): Promise<FormTemplate> {
  const res = await fetch(`${apiBase()}/forms/public/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const f = await res.json();
  return {
    id: f.id,
    title: f.title,
    targetCategoryId: f.targetDepartmentId,
    fields: f.fields,
    createdAt: f.createdAt,
  };
}

export async function submitForm(
  formId: string,
  data: Record<string, unknown>
): Promise<void> {
  const res = await fetch(`${apiBase()}/forms/submit/${formId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ data }),
  });
  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try {
      const b = await res.json();
      msg = b.message || JSON.stringify(b);
    } catch {}
    throw new Error(msg);
  }
}
