"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button, toast } from "@heroui/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FormField } from "@/components/ui/FormField";
import {
  contactSchema,
  getEmailLink,
  getMessageBody,
  type ContactValues,
} from "@/lib/contact-message";
import { contact } from "@/lib/site";

/** Writes the email for the visitor, who sends it from their own email app. */
export function ContactForm() {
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
      className="space-y-5"
    >
      <FormField control={control} name="name" label="Name" autoComplete="name" />
      <FormField control={control} name="subject" label="Subject" />
      <FormField control={control} name="message" label="Message" isMultiline />
      <div>
        <Button type="submit" size="lg" fullWidth>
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
    <div className="mt-5 rounded-xl bg-default p-5">
      <p className="font-semibold">Didn’t your email app open?</p>
      <p className="mt-1 text-pretty text-muted">
        Copy your message and send it to{" "}
        <span className="font-semibold break-all text-foreground">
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
