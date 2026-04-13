export type LeadPayload = {
  name: string;
  email: string;
  phone: string;
  message?: string;
  quizAnswers?: Record<string, string>;
};

export async function submitLead(payload: LeadPayload): Promise<{ ok: boolean; error?: string }> {
  const url = import.meta.env.VITE_FORM_ENDPOINT?.trim();
  if (!url) {
    console.info("[taina-aci] Lead (sem VITE_FORM_ENDPOINT):", payload);
    return { ok: true };
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return { ok: false, error: `HTTP ${res.status}` };
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Erro de rede" };
  }
}
