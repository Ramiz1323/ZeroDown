import { useEffect, useRef, useState } from "react";
import { SkeletonTheme } from "react-loading-skeleton";
import { Heart } from "lucide-react";

/**
 * 1. Skeleton Handoff
 * Renders react-loading-skeleton while loading, then hands off into children
 * with a blur-to-crisp transition so content never pops harshly.
 */
export function SkeletonHandoff({ loading, skeleton, children, className = "" }) {
  return (
    <SkeletonTheme
      baseColor="rgba(255, 255, 255, 0.06)"
      highlightColor="rgba(255, 255, 255, 0.14)"
      borderRadius="0.75rem"
    >
      {loading ? (
        <div className={`transition-opacity duration-200 ${className}`}>
          {skeleton}
        </div>
      ) : (
        <div className={`animate-handoff-in ${className}`}>{children}</div>
      )}
    </SkeletonTheme>
  );
}

/**
 * 2. Action Button (no hover movement)
 */
export function MagneticButton({
  children,
  className = "",
  disabled = false,
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`transition-colors duration-200 active:scale-[0.98] disabled:pointer-events-none ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

/**
 * 3. Button to Progress
 * Morphs a button into a sleek liquid progress bar state while loading.
 */
export function ProgressButton({
  loading = false,
  loadingText = "Processing...",
  children,
  className = "",
  type = "submit",
  disabled = false,
  ...props
}) {
  return (
    <MagneticButton
      type={type}
      disabled={disabled || loading}
      className={`relative overflow-hidden select-none ${
        loading ? "cursor-wait opacity-90" : ""
      } ${className}`}
      {...props}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <span className="animate-progress-shimmer absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        </span>
      )}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {loading ? (
          <>
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
            <span>{loadingText}</span>
          </>
        ) : (
          children
        )}
      </span>
    </MagneticButton>
  );
}

/**
 * 4. Glass Card (no hover tilt movement)
 */
export function VelocityTiltCard({ children, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * 5. Hold to Confirm Button
 * Prevents accidental destructive clicks by requiring an ~850ms press-and-hold.
 */
export function HoldToConfirmButton({
  onConfirm,
  children,
  holdDuration = 850,
  className = "",
  disabled = false,
}) {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const rafRef = useRef(null);
  const startRef = useRef(0);

  function cancelHold() {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setHolding(false);
    setProgress(0);
  }

  function startHold() {
    if (disabled) return;
    setHolding(true);
    startRef.current = performance.now();

    const tick = (now) => {
      const elapsed = now - startRef.current;
      const next = Math.min(elapsed / holdDuration, 1);
      setProgress(next);

      if (next >= 1) {
        cancelHold();
        onConfirm?.();
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }

  useEffect(() => () => cancelHold(), []);

  return (
    <button
      type="button"
      disabled={disabled}
      onMouseDown={startHold}
      onMouseUp={cancelHold}
      onMouseLeave={cancelHold}
      onTouchStart={startHold}
      onTouchEnd={cancelHold}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && !holding) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={cancelHold}
      title="Hold to confirm"
      className={`relative overflow-hidden select-none transition-transform duration-150 ${
        holding ? "scale-[0.97]" : ""
      } ${className}`}
    >
      <span
        aria-hidden="true"
        style={{ transform: `scaleX(${progress})` }}
        className="pointer-events-none absolute inset-0 origin-left bg-rose-500/35 transition-none"
      />
      <span className="relative z-10 flex items-center gap-1.5">
        {holding ? "Hold..." : children}
      </span>
    </button>
  );
}

/**
 * 6. Liquid Heart Button
 * Tactile UI-only favorite toggle with liquid pop and ripple ring.
 */
export function LiquidHeartButton({ className = "" }) {
  const [liked, setLiked] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  function toggle() {
    setLiked((prev) => !prev);
    setBurstKey((k) => k + 1);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={liked ? "Unlike course" : "Like course"}
      aria-pressed={liked}
      className={`relative inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md transition-colors hover:bg-white/[0.12] ${className}`}
    >
      {liked && burstKey > 0 && (
        <span
          key={burstKey}
          aria-hidden="true"
          className="animate-liquid-ripple pointer-events-none absolute inset-0 rounded-full border border-rose-400/60 bg-rose-400/20"
        />
      )}
      <Heart
        key={`icon-${burstKey}`}
        className={`h-4 w-4 transition-colors ${
          liked
            ? "animate-liquid-heart fill-rose-500 text-rose-500"
            : "text-slate-400 hover:text-white"
        }`}
      />
    </button>
  );
}

/**
 * 7. Toggle Squash
 * Pill switch whose thumb squashes horizontally during state transitions.
 */
export function SquashToggle({ checked, onChange, label }) {
  const [squashing, setSquashing] = useState(false);

  function handleClick() {
    setSquashing(true);
    onChange(!checked);
    setTimeout(() => setSquashing(false), 200);
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={handleClick}
      className="inline-flex items-center gap-2.5 text-xs font-medium text-slate-400 select-none hover:text-slate-200"
    >
      {label && <span>{label}</span>}
      <span
        className={`relative inline-flex h-6 w-11 items-center rounded-full border transition-colors duration-200 ${
          checked
            ? "border-white/30 bg-white"
            : "border-white/15 bg-white/[0.08]"
        }`}
      >
        <span
          className={`inline-block h-4 rounded-full shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            squashing ? "w-6" : "w-4"
          } ${
            checked
              ? "translate-x-5.5 bg-slate-950"
              : "translate-x-1 bg-slate-200"
          }`}
        />
      </span>
    </button>
  );
}
