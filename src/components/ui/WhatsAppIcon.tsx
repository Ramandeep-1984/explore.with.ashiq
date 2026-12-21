type Props = { className?: string; title?: string };

/**
 * WhatsApp glyph: a speech bubble filled with the official green
 * (#25D366) and a white handset inside. This mark is the only place
 * the brand palette yields to a platform colour.
 */
export function WhatsAppIcon({ className = "h-5 w-5", title }: Props) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <path
        fill="#25D366"
        d="M16 2.7C8.7 2.7 2.8 8.6 2.8 15.9c0 2.4.6 4.6 1.8 6.6L2.4 29.6l7.3-2.1c1.9 1 4 1.6 6.3 1.6 7.3 0 13.2-5.9 13.2-13.2S23.3 2.7 16 2.7Z"
      />
      <path
        fill="#FFFFFF"
        d="M22.9 19.6c-.4-.2-2.3-1.1-2.7-1.3-.4-.1-.7-.2-1 .2-.3.4-1 1.3-1.3 1.6-.2.3-.5.3-.9.1-1.2-.6-2.4-1.4-3.4-2.6-.8-1-1.4-2.2-1.5-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.2-.4.4-.6.1-.2 0-.5 0-.7-.1-.2-1-2.4-1.3-3.2-.3-.8-.6-.7-.9-.7h-.7c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.2s1.3 3.7 1.5 4c.2.3 2.6 4 6.3 5.6 2.3 1 3.2 1.1 4.4.9.7-.1 2.3-.9 2.6-1.8.3-.9.3-1.7.2-1.8-.1-.2-.4-.3-.8-.5Z"
      />
    </svg>
  );
}
