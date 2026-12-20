/**
 * Height shared by every hero widget on lg, where it sits on the hero photo.
 */
export const heroWidgetHeight = "lg:h-160";

/**
 * Frosted glass for widgets on the hero painting: the surfaces and hairlines
 * they use turn translucent, the widget blurs what sits behind it, and a
 * faint light ring replaces the panel chrome, which reads as a dark frame
 * on the painting.
 */
export const heroWidgetGlass =
  "[--color-background:oklch(0.19_0.005_260/0.55)] [--color-card:oklch(0.215_0.005_260/0.45)] [--color-muted-surface:oklch(0.24_0.005_260/0.45)] [--color-border:oklch(1_0_0/0.08)] *:backdrop-blur-xl *:shadow-2xl *:ring-1 *:ring-foreground/10";
