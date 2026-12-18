import { Modal } from "@/components/common/Modal";

interface LoginErrorModalProps {
  error: string | null;
  onClose: () => void;
}

export function LoginErrorModal({ error, onClose }: LoginErrorModalProps) {
  return (
    <Modal open={!!error} onClose={onClose} title="Connexion impossible">
      <p className="text-sm leading-relaxed text-zinc-600">{error}</p>

      <button
        type="button"
        onClick={onClose}
        className="mt-5 w-full cursor-pointer rounded-xl bg-[#d8ef78] px-4 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-[#cde862] active:scale-[0.99]"
      >
        Réessayer
      </button>
    </Modal>
  );
}