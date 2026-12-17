// Paired asterisks mark the short phrases a reader should see while scanning.
export default function CaseCopy({ text }: { text: string }) {
  return text.split("**").map((part, i) =>
    i % 2 ? <strong key={i} className="case-emphasis">{part}</strong> : part
  );
}
