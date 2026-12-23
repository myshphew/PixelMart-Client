import type { ComponentProps } from "react";
import { AuthDivider } from "./AuthDivider";
import { GoogleButton } from "./GoogleButton";

/** The Google button under a login or register form. */
export function GoogleLogin(props: ComponentProps<typeof GoogleButton>) {
  return (
    <>
      <AuthDivider />
      <GoogleButton {...props} />
    </>
  );
}
