"use client";

import { useMemo, useState } from "react";
import KujiTicket from "./KujiTicket";

type OpenedTicket = {
  ticket: number;
  result: number;
};

type Props = {
  openedTickets: OpenedTicket[];
  onSelect: (ticket: number) => void;
};

export default function KujiBoard({
  openedTickets,
  onSelect,
}: Props) {
  const tickets = useMemo(
    () => Array.from({ length: 40 }, (_, i) => i + 1),
    []
  );

  const [selectedTicket, setSelectedTicket] =
    useState<OpenedTicket | null>(null);

  function handleTicket(ticket: number) {
    const opened = openedTickets.find(
      (v) => v.ticket === ticket
    );

    if (opened) return;

    // 랜덤은 page.tsx에서 생성
    onSelect(ticket);
  }

  return (
    <>
      <div
        className="
          mx-auto
          grid
          w-full
          max-w-6xl
          grid-cols-2
          gap-4

          sm:grid-cols-3
          md:grid-cols-4
          lg:grid-cols-5
          xl:grid-cols-8
        "
      >
        {tickets.map((ticket) => {
          const opened = openedTickets.find(
            (v) => v.ticket === ticket
          );

          return (
            <KujiTicket
              key={ticket}
              number={ticket}
              opened={!!opened}
              result={opened?.result}
              onClick={() => {
                handleTicket(ticket);

                // page에서 상태가 업데이트되기 전
                // 임시로 모달을 열기 위해 예약
                requestAnimationFrame(() => {
                  const current = openedTickets.find(
                    (v) => v.ticket === ticket
                  );

                  if (current) {
                    setSelectedTicket(current);
                  }
                });
              }}
            />
          );
        })}
      </div>

      {selectedTicket && (
        <div
          className="
            fixed
            inset-0
            z-50
            flex
            items-center
            justify-center
            bg-black/40
            backdrop-blur-sm
          "
        >
          <div
            className="
              w-[340px]
              rounded-3xl
              bg-white
              p-8
              text-center
              shadow-2xl
            "
          >
            <div className="text-sm text-neutral-500">
              RESULT
            </div>

            <div className="mt-6 text-7xl font-black">
              {String(
                selectedTicket.result
              ).padStart(2, "0")}
            </div>
                        <button
              onClick={() => {
                setSelectedTicket(null);
              }}
              className="
                mt-8
                w-full
                rounded-xl
                bg-pink-400
                py-3
                text-base
                font-bold
                text-white
                transition
                hover:bg-pink-500
                active:scale-95
              "
            >
              확인
            </button>
          </div>
        </div>
      )}
    </>
  );
}