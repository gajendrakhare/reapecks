// Form types handled by /api/submit. Submissions are not stored: each one is emailed (see mailer.ts).

export const FORM_TYPES = {
  newsletter: { label: "Newsletter", message: "You're subscribed", public: "Someone just subscribed for new music & episodes" },
  booking: { label: "Inquiry", message: "Message sent to Reapecks", public: "A new booking / collab inquiry just came in" },
  "podcast-pitch": { label: "Podcast Pitch", message: "Pitch sent to the Don't Tell Anyone team", public: "A producer just pitched themselves for the podcast" },
} as const;

export type FormType = keyof typeof FORM_TYPES;

export interface Submission {
  id: string;
  ref: string;
  type: FormType;
  page: string;
  fields: Record<string, string>;
  createdAt: string;
}
