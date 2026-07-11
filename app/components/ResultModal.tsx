"use client";

type Props = {
  open: boolean;
  result: number | null;
  onClose: () => void;
};

export default function ResultModal({
  open,
  result,
  onClose,
}: Props) {
  if (!open) return null;

  return (
    <div
      className="
      fixed
      inset-0
      z-50
      flex
      items-center
      justify-center
      bg-black/35
      backdrop-blur-sm
      px-6
      "
    >
      <div
        className="
        w-full
        max-w-[340px]
        rounded-[32px]
        bg-white
        p-8
        text-center
        shadow-2xl
        "
      >
        <div className="text-3xl">
          🎀
        </div>

        <h2
          className="
          mt-3
          text-xl
          font-bold
          text-pink-500
          "
        >
          당첨 번호
        </h2>

        <div
          className="
          mt-6
          text-7xl
          font-black
          tracking-tight
          text-neutral-900
          "
        >
          {String(result ?? "--").padStart(2, "0")}
        </div>

        <button
          onClick={onClose}
          className="
          mt-8
          w-full
          rounded-2xl
          bg-pink-400
          py-4
          text-lg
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
  );
}