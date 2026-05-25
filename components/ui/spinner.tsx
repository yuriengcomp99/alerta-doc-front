import { Loader2 } from "lucide-react";

export function Spinner({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16">
      <Loader2 className="h-8 w-8 animate-spin text-primary" strokeWidth={2} />
      {label && <p className="text-sm text-muted">{label}</p>}
    </div>
  );
}
