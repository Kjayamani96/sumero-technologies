export const CONTACT_EMAIL = "contact@sumerotech.com";
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_PATTERN = /^\+?[\d\s().-]{7,25}$/;
export type ContactPayload = {
  topic: string;
  name: string;
  clinicName: string;
  email: string;
  phone: string;
  branches: string;
  requirement: string;
  consent: boolean;
  plan: string;
};
export function validateContact(body: unknown): {
  payload?: ContactPayload;
  error?: string;
} {
  if (!body || typeof body !== "object" || Array.isArray(body))
    return { error: "Please enter your clinic details." };
  const input = body as Record<string, unknown>;
  const read = (key: string) =>
    typeof input[key] === "string" ? input[key].trim() : "";
  // Older open tabs submit primaryInterest instead of requirement.
  // Normalise that schema without relaxing contact or consent validation.
  const requirement =
    read("requirement") ||
    (read("primaryInterest")
      ? [
          read("primaryInterest"),
          read("currentSystem") && `Current system: ${read("currentSystem")}`,
          read("preferredContact") &&
            `Preferred contact: ${read("preferredContact")}`,
        ]
          .filter(Boolean)
          .join("\n")
      : "");
  const topic = input.topic === undefined ? "healthos" : read("topic");
  if (!["general", "bizos", "healthos"].includes(topic))
    return { error: "Invalid enquiry topic." };
  const clinic = topic === "healthos";
  const payload = {
    topic,
    name: read("name"),
    clinicName: read("clinicName") || read("company"),
    email: read("email"),
    phone: read("phone"),
    branches: clinic ? read("branches") : "",
    requirement,
    consent: input.consent === true,
    plan: clinic ? read("plan") : "",
  };
  if (
    !payload.name ||
    (topic !== "general" && !payload.clinicName) ||
    !payload.requirement ||
    !payload.consent
  )
    return {
      error:
        "Enter your name, the required organisation details and your message, then confirm consent.",
    };
  if (!payload.email && !payload.phone)
    return {
      error: "Enter an email address or phone number so we can contact you.",
    };
  if (
    (payload.email && !EMAIL_PATTERN.test(payload.email)) ||
    (payload.phone &&
      (!PHONE_PATTERN.test(payload.phone) ||
        payload.phone.replace(/\D/g, "").length < 7))
  )
    return { error: "Please check your email address or phone number." };
  if (
    clinic &&
    (!/^\d{1,4}$/.test(payload.branches) || Number(payload.branches) < 1)
  )
    return { error: "Enter a branch count between 1 and 9999." };
  if (
    payload.name.length > 120 ||
    payload.clinicName.length > 160 ||
    payload.email.length > 254 ||
    payload.requirement.length > 2000 ||
    payload.plan.length > 120
  )
    return { error: "Please shorten your details and try again." };
  return { payload };
}
