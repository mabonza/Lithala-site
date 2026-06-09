declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
  }
}

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

export function trackEvent(
  action: string,
  category: string,
  label?: string,
  value?: number
) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", action, {
      event_category: category,
      event_label: label,
      value,
    });
  }
}

export const events = {
  contactFormSubmit: () =>
    trackEvent("form_submit", "Contact", "Contact Form Submission"),
  courseEnquiry: (courseName: string) =>
    trackEvent("course_enquiry", "Training", courseName),
  downloadProfile: () =>
    trackEvent("download", "Company Profile", "Company Profile Download"),
  whatsappClick: () => trackEvent("click", "WhatsApp", "WhatsApp CTA"),
  ctaClick: (label: string) => trackEvent("click", "CTA", label),
  consultationRequest: () =>
    trackEvent("click", "Consultation", "Request Consultation"),
};
