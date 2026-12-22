"use server";

export async function submitConsultation(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const area = String(formData.get("area") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!name || !email || !message) {
    return { ok: false, error: "Please fill in your name, email and message." };
  }
  if (!/^[^\s@]+@[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  console.log("New consultation:", { name, email, area, message });
  return { ok: true, message: "Thank you. We will contact you within one business day." };
}