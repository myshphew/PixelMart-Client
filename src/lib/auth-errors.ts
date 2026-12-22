/** Codes our own auth hooks send, next to Better Auth's built-in ones. */
export const ACCOUNT_BLOCKED = "ACCOUNT_BLOCKED";
export const INVALID_SIGN_UP = "INVALID_SIGN_UP";

export const EMAIL_TAKEN = "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL";

const messages: Record<string, string> = {
  [ACCOUNT_BLOCKED]:
    "This account has been blocked. Contact us if you think this is a mistake.",
  [INVALID_SIGN_UP]: "Some details aren’t valid. Check the form and try again.",
  [EMAIL_TAKEN]: "An account with this email already exists. Log in instead.",
  INVALID_EMAIL_OR_PASSWORD: "That email and password don’t match.",
  PROVIDER_NOT_FOUND: "Google login isn’t available yet. Use your email.",
  // Google's callback puts these in the URL.
  account_not_linked:
    "This email already has a password. Log in with it instead.",
  access_denied: "Google login was cancelled.",
};

type AuthError = { code?: string; status?: number };

export function getAuthErrorMessage({ code, status }: AuthError) {
  if (status === 429) return "Too many tries. Wait a moment and try again.";
  return (
    (code && messages[code]) || "Something went wrong. Please try again."
  );
}
