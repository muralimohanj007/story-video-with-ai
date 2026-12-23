import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import { Button } from "./button";
export function Modal({
  title,
  children,
  close,
}: {
  title: string;
  children: React.ReactNode;
  close: () => void;
}) {
  return (
    <Dialog.Root
      open
      onOpenChange={(o) => {
        if (!o) close();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm" />
        <Dialog.Content
          onOpenAutoFocus={(event) => {
            const search = (
              event.target as HTMLElement
            ).querySelector<HTMLInputElement>('input[type="search"]');
            if (search) {
              event.preventDefault();
              search.focus();
            }
          }}
          aria-describedby={undefined}
          className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,520px)] max-h-[85dvh] overflow-auto bg-card rounded-2xl border p-6 shadow-xl"
        >
          <div className="mb-5 flex gap-2 items-center justify-between">
            <Dialog.Title className="text-xl font-bold break-words min-w-0">
              {title}
            </Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Close">
                <X size={18} />
              </Button>
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
