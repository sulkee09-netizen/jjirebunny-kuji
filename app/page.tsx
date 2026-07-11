"use client";

import { useEffect, useState } from "react";
import KujiBoard from "./components/KujiBoard";
import ResultModal from "./components/ResultModal";

type OpenedTicket = {
  ticket: number;
  result: number;
};

export default function HomePage() {
  const [started, setStarted] = useState(false);

  const [openedTickets, setOpenedTickets] = useState<
    OpenedTicket[]
  >([]);

  const [selectedResult, setSelectedResult] =
    useState<number | null>(null);

  const [modalOpen, setModalOpen] =
    useState(false);

  useEffect(() => {
    document.body.style.overflow = modalOpen
      ? "hidden"
      : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  function handleSelect(ticket: number) {
    const already = openedTickets.find(
      (v) => v.ticket === ticket
    );

    if (already) return;

    const result =
      Math.floor(Math.random() * 40) + 1;

    setOpenedTickets((prev) => [
      ...prev,
      {
        ticket,
        result,
      },
    ]);

    setSelectedResult(result);

    setModalOpen(true);
  }

  return (
    <>
      {!started ? (
        <main className="flex min-h-dvh items-center justify-center bg-neutral-100 px-6">
          <div className="w-full max-w-md text-center">

            <h1 className="text-4xl font-black text-pink-500">
              🎀 JJiReBunny Kuji 🎀
            </h1>

            <p className="mt-6 text-lg font-semibold">
              모여봐요 찌레바🐸🦊🐰
            </p>

            <p className="mt-3 text-2xl font-black">
              오늘의 행운💣 BOMB!
            </p>

            <div className="mt-10 text-sm text-neutral-500">
              ↑ Click
            </div>

            <button
              onClick={() => setStarted(true)}
              className="
                mt-2
                w-full
                rounded-2xl
                bg-pink-400
                py-5
                text-xl
                font-bold
                text-white
              "
            >
              🥕 뽑아바-니 🐰
            </button>

            <p className="mt-8 text-sm text-neutral-500">
              🫧오늘 남은 행운 1회🛁
            </p>

            <footer className="mt-14 text-xs text-neutral-400">
              © 2026 JJiReBunny Kuji
            </footer>

          </div>
        </main>
      ) : (
        <main className="min-h-dvh bg-neutral-100">

          <section className="mx-auto w-full max-w-7xl px-4 py-10">

            <KujiBoard
              openedTickets={openedTickets}
              onSelect={handleSelect}
            />

          </section>

        </main>
      )}

      <ResultModal
        open={modalOpen}
        result={selectedResult}
        onClose={() => {
          setModalOpen(false);
          setSelectedResult(null);
        }}
      />
    </>
  );
}