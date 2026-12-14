import { email } from "@/content/site";

/** Turns the plain email address in legal copy into a mailto link. */
export function LinkifyEmail({ text }: { text: string }) {
  const parts = text.split(email);
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && (
            <a
              href={`mailto:${email}`}
              className="font-medium text-cobalt hover:underline"
            >
              {email}
            </a>
          )}
        </span>
      ))}
    </>
  );
}
