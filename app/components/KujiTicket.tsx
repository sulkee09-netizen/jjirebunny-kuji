"use client";

import { CSSProperties, useRef, useState } from "react";

type Props = {
  number: number;
  opened: boolean;
  result?: number;
  onClick: () => void;
};

const OPEN_DISTANCE = 180;
const MAX_SLIDE = 60;
const MAX_GAP = 18;

export default function KujiTicket({
  number,
  opened,
  result,
  onClick,
}: Props) {
  const startX = useRef(0);

  const [dragging, setDragging] =
    useState(false);

  const [progress, setProgress] =
    useState(0);

  const [direction, setDirection] =
    useState<"left" | "right">("right");

  function handlePointerDown(
    e: React.PointerEvent<HTMLDivElement>
  ) {
    if (opened) return;

    startX.current = e.clientX;

    setDragging(true);

    e.currentTarget.setPointerCapture(
      e.pointerId
    );
  }

  function handlePointerMove(
    e: React.PointerEvent<HTMLDivElement>
  ) {
    if (!dragging) return;

    const diff =
      e.clientX - startX.current;

    setDirection(
      diff >= 0
        ? "right"
        : "left"
    );

    setProgress(
      Math.min(
        Math.abs(diff) /
          OPEN_DISTANCE,
        1
      )
    );
  }

  function handlePointerUp() {
    if (!dragging) return;

    setDragging(false);

    if (progress >= 1) {
      onClick();
    }

    setProgress(0);
  }

  const slide =
    progress * MAX_SLIDE;

  const gap =
    progress * MAX_GAP;

  const firstReveal =
    direction === "right"
      ? `${Math.min(
          progress * 180,
          100
        )}%`
      : opened
      ? "100%"
      : "0%";

  const secondReveal =
    direction === "left"
      ? `${Math.min(
          progress * 180,
          100
        )}%`
      : opened
      ? "100%"
      : "0%";

  const leftStyle: CSSProperties = {
    transform:
      direction === "right"
        ? `translateX(${-slide}px)`
        : "translateX(0)",

    marginRight: `${gap}px`,
  };

  const rightStyle: CSSProperties = {
    transform:
      direction === "left"
        ? `translateX(${slide}px)`
        : "translateX(0)",

    marginLeft: `${gap}px`,
  };

  return (
    <div
      className="
      relative
      aspect-[5/7]
      w-full
      touch-none
      select-none
      "
      onPointerDown={
        handlePointerDown
      }
      onPointerMove={
        handlePointerMove
      }
      onPointerUp={
        handlePointerUp
      }
      onPointerCancel={
        handlePointerUp
      }
    >
          {/* ===========================
            BACK
      =========================== */}

      <div>
        className="
        absolute
        inset-0
        overflow-hidden
        rounded-[28px]
        border
        border-pink-200
        bg-white
        "
      >
        <div
          className="
          flex
          h-full
          items-center
          justify-center
          text-6xl
          font-black
          tracking-tight
          leading-none
          text-pink-500
          "
        >

          {/* 첫 번째 숫자 */}

          <div
            className="
            overflow-hidden
            transition-[width]
            duration-75
            "
            style={{
              width: firstReveal,
            }}
          >
            <div className="translate-x-[1px]">
              {String(result ?? "--")[0]}
            </div>
          </div>

          {/* 두 번째 숫자 */}

          <div
            className="
            overflow-hidden
            transition-[width]
            duration-75
            "
            style={{
              width: secondReveal,
            }}
          >
            <div className="-translate-x-[1px]">
              {String(result ?? "--")[1]}
            </div>
          </div>

        </div>

      </div>
            {/* ===========================
            LEFT PAPER
      =========================== */}

      <div
        className="
        absolute
        left-0
        top-0
        bottom-0
        w-1/2
        overflow-hidden
        "
        style={leftStyle}
      >
        <div
          className="
          h-full
          w-[200%]
          rounded-[28px]
          border
          border-pink-300
          bg-pink-100
          shadow-sm
          "
        >
          <div className="flex h-full flex-col items-center justify-center">

            <div className="text-xs font-bold tracking-[0.3em] text-pink-400">
              JJiReBunny
            </div>

            <div className="mt-3 text-2xl font-black text-pink-500">
              KUJI
            </div>

            <div className="my-5 h-px w-16 bg-pink-200" />

            <div className="text-xs text-pink-400">
              No.
            </div>

            <div className="text-3xl font-black text-pink-500">
              {String(number).padStart(2, "0")}
            </div>

          </div>
        </div>
      </div>

      {/* ===========================
            RIGHT PAPER
      =========================== */}

      <div
        className="
        absolute
        right-0
        top-0
        bottom-0
        w-1/2
        overflow-hidden
        "
        style={rightStyle}
      >
        <div
          className="
          ml-[-100%]
          h-full
          w-[200%]
          rounded-[28px]
          border
          border-pink-300
          bg-pink-100
          shadow-sm
          "
        >
          <div className="flex h-full flex-col items-center justify-center">

            <div className="text-xs font-bold tracking-[0.3em] text-pink-400">
              JJiReBunny
            </div>

            <div className="mt-3 text-2xl font-black text-pink-500">
              KUJI
            </div>

            <div className="my-5 h-px w-16 bg-pink-200" />

            <div className="text-xs text-pink-400">
              No.
            </div>

            <div className="text-3xl font-black text-pink-500">
              {String(number).padStart(2, "0")}
            </div>

          </div>
        </div>
      </div>
            {/* ===========================
            가운데 절취선
      =========================== */}

      <div
        className="
        pointer-events-none
        absolute
        inset-y-2
        left-1/2
        z-20
        -translate-x-1/2
        flex
        flex-col
        items-center
        justify-center
        gap-[5px]
        "
        style={{
          opacity: 1 - progress * 0.7,
        }}
      >
        {Array.from({ length: 16 }).map((_, i) => (
          <div
            key={i}
            className="
            h-[8px]
            w-[2px]
            rounded-full
            bg-pink-300
            "
          />
        ))}
      </div>

      {/* ===========================
            드래그 진행도
      =========================== */}

      {!opened && dragging && (
        <div
          className="
          pointer-events-none
          absolute
          bottom-3
          left-3
          right-3
          h-1
          overflow-hidden
          rounded-full
          bg-pink-100
          "
        >
          <div
            className="
            h-full
            rounded-full
            bg-pink-400
            transition-all
            duration-75
            "
            style={{
              width: `${progress * 100}%`,
            }}
          />
        </div>
      )}

      {/* ===========================
            이미 뽑은 티켓
      =========================== */}

      {opened && (
        <div
          className="
          absolute
          inset-0
          rounded-[28px]
          bg-neutral-300/60
          backdrop-blur-[2px]
          "
        />
      )}
    </div>
  );
}