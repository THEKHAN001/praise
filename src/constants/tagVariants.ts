export const tagVariants = {
  green: {
    container: "bg-green-100 text-green-700",
    dot: "bg-green-500",
  },

  blue: {
    container: "bg-blue-100 text-blue-700",
    dot: "bg-blue-500",
  },

  gray: {
    container: "bg-gray-100 text-gray-700",
    dot: "bg-gray-500",
  },

  purple: {
    container: "bg-purple-100 text-purple-700",
    dot: "bg-purple-500",
  },

  red: {
    container: "bg-red-100 text-red-700",
    dot: "bg-red-500",
  },

  yellow: {
    container: "bg-yellow-100 text-yellow-700",
    dot: "bg-yellow-500",
  },

  cyan: {
    container: "bg-cyan-100 text-cyan-700",
    dot: "bg-cyan-500",
  },
} as const;

export type TagVariant = keyof typeof tagVariants;
