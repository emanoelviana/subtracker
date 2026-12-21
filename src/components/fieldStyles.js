import { cva } from "class-variance-authority";

export const fieldControl = cva(
  "w-full min-w-0 rounded-lg bg-transparent px-4 py-2 lg:py-3 text-base leading-6 font-normal text-[#1a1a1c] inset-ring inset-ring-[#ceced4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black aria-invalid:inset-ring-red-700 aria-invalid:focus-visible:outline-red-700",
);
