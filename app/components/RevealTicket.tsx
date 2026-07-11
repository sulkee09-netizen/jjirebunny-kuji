"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  animate,
} from "framer-motion";
import {
  PointerEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export interface TicketProps {
  id: number;
  number: string;
  opened: boolean;
  disabled?: boolean;
  onComplete: (number: string) => void;
}

const MAX_DRAG = 260;

export function Ticket({
  id,
  number,
  opened,
  disabled = false,
  onComplete,
}: TicketProps) {
  const ticketRef = useRef<HTMLDivElement>(null);

  const dragX = useMotionValue(0);
  const springX = useSpring(dragX, {
    stiffness: 350,
    damping: 32,
  });

  const [dragging, setDragging] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [revealed, setRevealed] = useState(opened);

  const startX = useRef(0);

  const progress = useMemo(() => {
    return Math.min(
      Math.abs(springX.get()) / MAX_DRAG,
      1
    );
  }, [springX]);

  const revealPercent = Math.min(
    Math.abs(dragX.get()) / MAX_DRAG,
    1
  );

  useEffect(() => {
    if (opened) {
      setRevealed(true);
    }
  }, [opened]);

  function pointerDown(e: PointerEvent<HTMLDivElement>) {
    if (disabled || revealed) return;

    e.currentTarget.setPointerCapture(e.pointerId);

    startX.current = e.clientX;
    setDragging(true);
  }

  function pointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!dragging) return;

    const delta = e.clientX - startX.current;

    if (delta >= 0) {
      setDirection("right");
    } else {
      setDirection("left");
    }

    dragX.set(delta);
  }

  function pointerUp() {
    if (!dragging) return;

    setDragging(false);

    const distance = Math.abs(dragX.get());

    if (distance >= MAX_DRAG) {
      animate(dragX, direction === "right" ? MAX_DRAG : -MAX_DRAG, {
        duration: 0.18,
      });

      setTimeout(() => {
        setRevealed(true);
        onComplete(number);
      }, 180);

      return;
    }

    animate(dragX, 0, {
      duration: 0.25,
    });
  }

  const leftReveal =
    direction === "right"
      ? `${revealPercent * 100}%`
      : "100%";

  const rightReveal =
    direction === "left"
      ? `${revealPercent * 100}%`
      : "100%";

  return (
    <motion.div
      ref={ticketRef}
      onPointerDown={pointerDown}
      onPointerMove={pointerMove}
      onPointerUp={pointerUp}
      onPointerCancel={pointerUp}
      className={[
        "relative",
        "aspect-[5/7]",
        "w-full",
        "max-w-[170px]",
        "touch-none",
        "select-none",
        disabled && "opacity-45",
      ].join(" ")}
      style={{
        x: springX,
      }}
    >
      {/* 뒷번호 */}
      <div className="absolute inset-0 overflow-hidden rounded-2xl border bg-white shadow-inner">

        <div className="absolute inset-0 flex items-center justify-center">

          {/* 첫 번째 숫자 */}

          <div
            className="overflow-hidden"
            style={{
              width:
                direction === "right"
                  ? leftReveal
                  : revealed
                  ? "100%"
                  : "0%",
            }}
          >
            <span className="block text-6xl font-black tracking-tight">
              {number[0]}
            </span>
          </div>

          {/* 두 번째 숫자 */}

          <div
            className="overflow-hidden"
            style={{
              width:
                direction === "left"
                  ? rightReveal
                  : revealed
                  ? "100%"
                  : "0%",
            }}
          >
            <span className="block text-6xl font-black tracking-tight">
              {number[1]}
            </span>
          </div>

        </div>
      </div>

      {/* 앞면 티켓 */}

      <motion.div
        className="absolute inset-0 overflow-hidden rounded-2xl border bg-amber-100 shadow-lg"
        style={{
          clipPath:
            direction === "right"
              ? `inset(0 ${revealPercent * 100}% 0 0)`
              : `inset(0 0 0 ${revealPercent * 100}%)`,
        }}
      >
        <div className="flex h-full flex-col items-center justify-center">

          <span className="text-xs font-semibold tracking-[0.35em] text-neutral-500">
            CHIRAEBA
          </span>

          <span className="mt-3 text-2xl font-black">
            TICKET
          </span>

          <div className="mt-5 h-px w-14 bg-neutral-300" />

          <span className="mt-5 text-xs text-neutral-400">
            No. {id.toString().padStart(2, "0")}
          </span>

        </div>

      </motion.div>
       <div className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2">
        <div className="flex h-full flex-col items-center justify-center gap-1">
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className="h-2 w-[2px] rounded-full bg-neutral-300"
            />
          ))}
        </div>
      </div>

      {/* 찢어지는 효과 */}

      {!revealed && (
        <motion.div
          className="pointer-events-none absolute inset-0"
          animate={{
            opacity: revealPercent > 0 ? 1 : 0,
          }}
        >
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-white blur-[2px]"
            style={{
              left:
                direction === "right"
                  ? `${revealPercent * 100}%`
                  : `${100 - revealPercent * 100}%`,
            }}
          />
        </motion.div>
      )}

      {/* 이미 뽑힘 오버레이 */}

      {revealed && (
        <div className="absolute inset-0 rounded-2xl bg-neutral-300/70 backdrop-blur-[1px]" />
      )}
    </motion.div>
  );
}