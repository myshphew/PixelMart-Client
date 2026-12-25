"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Skeleton, toast } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
  useForm,
  useWatch,
  type Control,
  type FieldPath,
} from "react-hook-form";
import { FormMessage } from "@/components/auth/FormMessage";
import { StatusChip } from "@/components/dashboard/StatusChip";
import {
  cardClass,
  cardCornerClass,
  cardGapClass,
} from "@/components/dashboard/styles";
import { EmptyState } from "@/components/ui/EmptyState";
import { Fact } from "@/components/ui/Fact";
import { FormField } from "@/components/ui/FormField";
import { profileKey, useProfile } from "@/hooks/useProfile";
import { api, ApiError } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import {
  MAX_BIO_LENGTH,
  profileSchema,
  type ProfileValues,
} from "@/lib/profile-schema";
import { roleLabels } from "@/lib/roles";
import type { Profile } from "@/types/account";
import { ProfilePhoto } from "./ProfilePhoto";

/** Who they are beside the form, or above it on a phone. */
const layoutClass = `grid grid-cols-1 items-start md:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[20rem_minmax(0,1fr)] ${cardGapClass}`;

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
  return (
    <div className={layoutClass}>
      <Skeleton className={`h-70 md:h-110 ${cardCornerClass}`} />
      <Skeleton className={`h-110 ${cardCornerClass}`} />
    </div>
  );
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
    <div className={layoutClass}>
      <div className={cardClass}>
        <div className="flex items-center gap-4 md:block">
          <div className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-xl bg-default md:w-full">
            <PhotoPreview
              control={control}
              name={profile.storeName ?? profile.name}
            />
          </div>
          <h2 className="text-2xl leading-tight font-bold tracking-title text-balance wrap-anywhere md:mt-5">
            {profile.storeName ?? profile.name}
          </h2>
        </div>
        <dl className="mt-3 -mb-2.5 divide-y divide-border">
          <Fact term="Email">{profile.email}</Fact>
          <Fact term="Role">{roleLabels[profile.role]}</Fact>
          <Fact term="Status">
            <StatusChip status={profile.status} />
          </Fact>
        </dl>
      </div>

      <form
        method="post"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className={cardClass}
      >
        {message && (
          <div className="mb-5">
            <FormMessage message={message} />
          </div>
        )}
        <div className="grid items-start gap-5 sm:grid-cols-2">
          <FormField
            control={control}
            name="name"
            label="Name"
            autoComplete="name"
          />
          {isSeller && (
            <FormField control={control} name="storeName" label="Store name" />
          )}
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
          <div className={isSeller ? "" : "sm:col-span-2"}>
            <FormField
              control={control}
              name="image"
              label="Photo link"
              isOptional
              type="url"
              placeholder="https://"
            >
              <p className="text-sm text-muted">
                Your picture changes as soon as the link works.
              </p>
            </FormField>
          </div>
          <div className="sm:col-span-2">
            <FormField
              control={control}
              name="bio"
              label={isSeller ? "Store bio" : "Bio"}
              isOptional
              isMultiline
            >
              <BioLength control={control} />
            </FormField>
          </div>
        </div>
        <Button
          type="submit"
          isDisabled={!formState.isDirty}
          isPending={formState.isSubmitting}
          className="mt-6"
        >
          {formState.isSubmitting ? "Saving…" : "Save changes"}
        </Button>
      </form>
    </div>
  );
}

type WatchProps = { control: Control<ProfileValues> };

/** The photo behind the link in the form, once typing stops. */
function PhotoPreview({ control, name }: WatchProps & { name: string }) {
  const link = useWatch({ control, name: "image" });
  const [settledLink, setSettledLink] = useState(link);

  // Half-typed links would load pictures from the wrong place.
  useEffect(() => {
    const timer = setTimeout(() => setSettledLink(link), 500);
    return () => clearTimeout(timer);
  }, [link]);

  const { data } = profileSchema.shape.image.safeParse(settledLink);
  return <ProfilePhoto name={name} photo={data || null} />;
}

function BioLength({ control }: WatchProps) {
  const { length } = useWatch({ control, name: "bio" });
  return (
    <p
      className={`text-right text-sm tabular-nums ${length > MAX_BIO_LENGTH ? "text-danger" : "text-muted"}`}
    >
      {length}/{MAX_BIO_LENGTH}
      <span className="sr-only"> characters used</span>
    </p>
  );
}
