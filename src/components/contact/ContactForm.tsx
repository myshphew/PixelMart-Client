"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button, toast } from "@heroui/react";
import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { FormField } from "@/components/ui/FormField";
import {
  contactSchema,
  getEmailLink,
  getMessageBody,
  type ContactValues,
} from "@/lib/contact-message";
import { contact } from "@/lib/site";

/** Airmail stripes. */
const stripes =
  "bg-[repeating-linear-gradient(-45deg,var(--color-coral)_0_14px,#fff_14px_28px,var(--color-accent)_28px_42px,#fff_42px_56px)]";

/**
 * A postcard: the message on the left, and the address, as children, on the
 * right. It writes the email for the visitor, who sends it from their own
 * email app.
 */
export function ContactForm({ children }: { children: ReactNode }) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { control, handleSubmit, getValues } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", subject: "", message: "" },
  });

  function onSubmit(values: ContactValues) {
    window.location.assign(getEmailLink(values));
    setIsSubmitted(true);
  }

  return (
    <form
      method="post"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className={`nest-7 border border-border p-2 sm:nest-9 sm:p-3 ${stripes}`}
    >
      <div className="grid grid-cols-1 nest-5 bg-surface p-5 sm:nest-6 sm:p-9 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-5 lg:pe-9 [&_textarea]:min-h-40 lg:[&_textarea]:min-h-56">
          <FormField control={control} name="name" label="Name" autoComplete="name" />
          <FormField control={control} name="subject" label="Subject" />
          <FormField control={control} name="message" label="Message" isMultiline />
        </div>

        <div className="flex flex-col border-border max-lg:mt-6 max-lg:border-t max-lg:pt-6 lg:border-l lg:ps-9">
          {children}
          <div className="mt-auto pt-6">
            <Button type="submit" size="lg" fullWidth className="h-12 md:h-12">
              Open in your email app
            </Button>
            <p className="mt-3 text-sm text-pretty text-muted">
              We’ll fill in the email. You send it from your own address.
            </p>
            <div role="status">
              {isSubmitted && (
                <NoEmailApp getText={() => getMessageBody(getValues())} />
              )}
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

/** Browsers don't say whether an email app opened, so always offer this. */
function NoEmailApp({ getText }: { getText: () => string }) {
  async function copy() {
    try {
      await navigator.clipboard.writeText(getText());
      toast.success("Your message was copied");
    } catch {
      toast.danger("We couldn’t copy it. Please select the text instead.");
    }
  }

  return (
    <div className="mt-5 border-t border-border pt-5">
      <p className="font-semibold">Didn’t your email app open?</p>
      <p className="mt-1 text-pretty text-muted">
        Copy your message and send it to{" "}
        <span className="font-semibold wrap-anywhere text-foreground">
          {contact.email}
        </span>
        .
      </p>
      <Button variant="outline" className="mt-4" onPress={copy}>
        Copy message
      </Button>
    </div>
  );
}
