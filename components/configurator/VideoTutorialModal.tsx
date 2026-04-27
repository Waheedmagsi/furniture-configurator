"use client";

interface VideoTutorialModalProps {
  open: boolean;
  onClose: () => void;
}

// TODO: replace placeholder /tutorial.mp4 with the official Mobles 114 tutorial URL.
const TUTORIAL_SRC = "/tutorial.mp4";

export default function VideoTutorialModal({ open, onClose }: VideoTutorialModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
      onClick={onClose}
    >
      <div
        className="bg-black rounded-md shadow-xl w-full max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3 flex items-center justify-between text-stone-200">
          <h2 className="text-sm uppercase tracking-widest">Tutorial</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-stone-300 hover:text-white text-xl leading-none"
          >
            ×
          </button>
        </div>
        <div className="aspect-video w-full bg-black">
          <video
            src={TUTORIAL_SRC}
            controls
            className="w-full h-full"
            poster=""
          >
            Sorry, your browser doesn&apos;t support embedded video.
          </video>
        </div>
      </div>
    </div>
  );
}
