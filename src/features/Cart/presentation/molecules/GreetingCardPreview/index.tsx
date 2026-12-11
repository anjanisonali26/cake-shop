import { Logo } from "@commons-ui/molecules/Logo";

/** A greeting card that swings open and shows the message being typed. */
export function GreetingCardPreview({ message }: { message: string }) {
  return (
    <div aria-hidden className="mt-3 flex justify-center py-2 [perspective:900px]">
      {/* The right half is the inside page; the cover swings out to the left. */}
      <div className="relative ml-[40%] h-40 w-[40%] max-w-44 [transform-style:preserve-3d]">
        <div className="flex h-full items-center justify-center overflow-hidden border bg-card p-3 text-center shadow-md">
          <p className="font-serif text-sm italic wrap-anywhere">
            {message.trim() || <span className="text-muted-foreground">Your message here</span>}
          </p>
        </div>
        <div className="absolute inset-0 origin-left [transform-style:preserve-3d] [transform:rotateY(-155deg)] motion-safe:animate-[card-open_800ms_ease-out_both]">
          {/* Two faces, so the logo is never seen mirrored from behind. */}
          <div className="absolute inset-0 flex items-center justify-center bg-primary text-primary-foreground shadow-md [backface-visibility:hidden]">
            <Logo className="text-xs opacity-80" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center border bg-accent text-2xl text-maroon [backface-visibility:hidden] [transform:rotateY(180deg)]">
            ♥
          </div>
        </div>
      </div>
    </div>
  );
}
