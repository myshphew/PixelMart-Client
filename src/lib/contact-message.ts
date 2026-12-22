import { z } from "zod";
import { contact } from "./site";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter your name.")
    .max(60, "Use 60 characters or fewer."),
  subject: z
    .string()
    .trim()
    .min(1, "Enter a subject.")
    .max(100, "Use 100 characters or fewer."),
  // Email apps cut off or refuse very long links.
  message: z
    .string()
    .trim()
    .min(1, "Write your message.")
    .max(1000, "Use 1,000 characters or fewer."),
});

export type ContactValues = z.infer<typeof contactSchema>;

export const getMessageBody = ({ message, name }: ContactValues) =>
  `${message}\n\n${name}`;

/** A link that opens a new email with everything filled in. */
export function getEmailLink(values: ContactValues) {
  const subject = encodeURIComponent(values.subject);
  // Email links need Windows-style line breaks.
  const body = encodeURIComponent(
    getMessageBody(values).replace(/\r?\n/g, "\r\n"),
  );
  return `mailto:${contact.email}?subject=${subject}&body=${body}`;
}
