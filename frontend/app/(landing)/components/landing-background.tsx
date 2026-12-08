import type { CSSProperties } from "react";

type BlobStyle = CSSProperties & {
  "--blob-x": string;
  "--blob-y": string;
  "--blob-duration": string;
  "--blob-delay": string;
};

const blobs: Array<{ className: string; style: BlobStyle }> = [
  {
    className: "-left-[10%] -top-[10%] h-[60vh] w-[60vw] bg-blue-300/15 blur-[120px]",
    style: { "--blob-x": "50px", "--blob-y": "30px", "--blob-duration": "20s", "--blob-delay": "0s" },
  },
  {
    className: "-right-[10%] top-[20%] h-[70vh] w-[50vw] bg-indigo-300/10 blur-[130px]",
    style: { "--blob-x": "-30px", "--blob-y": "60px", "--blob-duration": "25s", "--blob-delay": "2s" },
  },
  {
    className: "left-[20%] bottom-[-20%] h-[60vh] w-[60vw] bg-sky-200/15 blur-[120px]",
    style: { "--blob-x": "40px", "--blob-y": "-40px", "--blob-duration": "22s", "--blob-delay": "5s" },
  },
];

/**
 * Decorative page background. The blobs drift with a CSS animation so the
 * browser can run it on the compositor instead of the main JavaScript thread.
 */
export function LandingBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-50 overflow-hidden bg-(--primecore-background)">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {blobs.map((blob) => (
        <div key={blob.className} className={`landing-blob absolute rounded-full ${blob.className}`} style={blob.style} />
      ))}
    </div>
  );
}
