export const colors = {
  // Backgrounds
  backgroundPrimary: "#0A0E17",   // Space Deep — main app background
  backgroundCard: "#131A26",      // Midnight Surface — card/block base
  borderSubtle: "#202B3E",        // Sky Border — dividers and outlines

  // Text
  textPrimary: "#FFFFFF",         // Text Pure White — titles and key data
  textSecondary: "#8A99AD",       // Cloud Gray — labels, notes, support text

  // Actions
  actionPrimary: "#00E5FF",       // Cyan Neon — scan button and highlights
  actionDestructive: "#FF5252",   // Warning Coral — cancel, delete, errors
} as const;

export type ColorKey = keyof typeof colors;
