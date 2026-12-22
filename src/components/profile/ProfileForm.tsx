"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Skeleton, toast } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import { FormMessage } from "@/components/auth/FormMessage";
import { StatusChip } from "@/components/dashboard/StatusChip";
import { EmptyState } from "@/components/ui/EmptyState";
import { FormField } from "@/components/ui/FormField";
import { profileKey, useProfile } from "@/hooks/useProfile";
import { api, ApiError } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { profileSchema, type ProfileValues } from "@/lib/profile-schema";
import { roleLabels } from "@/lib/roles";
import type { Profile } from "@/types/account";

/** The signed-in user's own details, for every role. */
export function ProfileForm() {
  const { data, error, refetch } = useProfile();

  if (data) return <EditProfile profile={data} />;
  if (error) {
    return (
      <EmptyState
        title="We couldn’t load your profile"
        description={error.message}
        action={<Button onPress={() => refetch()}>Try again</Button>}
      />
    );
  }
  return <Skeleton className="h-96 max-w-xl rounded-xl" />;
}

const toValues = ({
  name,
  storeName,
  image,
  phone,
  bio,
}: Profile): ProfileValues => ({
  name,
  storeName: storeName ?? undefined,
  image: image ?? "",
  phone: phone ?? "",
  bio: bio ?? "",
});

function EditProfile({ profile }: { profile: Profile }) {
  const queryClient = useQueryClient();
  const { refetch: refetchSession } = authClient.useSession();
  const [message, setMessage] = useState<string>();
  const { control, handleSubmit, reset, setError, formState } =
    useForm<ProfileValues>({
      resolver: zodResolver(profileSchema),
      defaultValues: toValues(profile),
    });

  async function onSubmit(values: ProfileValues) {
    setMessage(undefined);
    try {
      const updated = await api<Profile>("/users/me", {
        method: "PATCH",
        body: values,
      });
      queryClient.setQueryData(profileKey, updated);
      reset(toValues(updated));
      toast.success("Your profile was saved");
      // A seller's name and photo are on their other pages too.
      queryClient.invalidateQueries({ queryKey: ["seller"] });
      // The navbar shows the name from the session.
      await refetchSession();
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
      setMessage(error.message);
      for (const [field, text] of Object.entries(error.fields)) {
        setError(field as FieldPath<ProfileValues>, { message: text });
      }
    }
  }

  const isSeller = profile.storeName !== null;

  return (
    <div className="max-w-xl rounded-xl border border-border bg-surface p-6 sm:p-8">
      <dl className="mb-6 grid gap-4 border-b border-border pb-6 sm:grid-cols-[2fr_1fr_1fr]">
        <div className="min-w-0">
          <dt className="text-sm text-muted">Email</dt>
          <dd className="break-words">{profile.email}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Role</dt>
          <dd>{roleLabels[profile.role]}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Status</dt>
          <dd>
            <StatusChip status={profile.status} />
          </dd>
        </div>
      </dl>

      <form
        method="post"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        {message && <FormMessage message={message} />}
        <FormField control={control} name="name" label="Name" autoComplete="name" />
        {isSeller && (
          <FormField control={control} name="storeName" label="Store name" />
        )}
        <FormField
          control={control}
          name="image"
          label="Photo link"
          isOptional
          type="url"
          placeholder="https://"
        />
        <FormField
          control={control}
          name="phone"
          label="Phone"
          isOptional
          type="tel"
          autoComplete="tel"
        >
          {isSeller && (
            <p className="text-sm text-muted">
              Buyers never see your phone or email.
            </p>
          )}
        </FormField>
        <FormField
          control={control}
          name="bio"
          label={isSeller ? "Store bio" : "Bio"}
          isOptional
          isMultiline
        />
        <Button
          type="submit"
          isDisabled={!formState.isDirty}
          isPending={formState.isSubmitting}
        >
          {formState.isSubmitting ? "Saving…" : "Save changes"}
        </Button>
      </form>
    </div>
  );
}
