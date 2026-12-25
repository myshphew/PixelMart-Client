/** The corners that go with a card's padding. */
export const cardCornerClass = "nest-5 sm:nest-6";

/** A card's edges, for content that brings its own padding. */
export const cardEdgeClass = `${cardCornerClass} border border-border bg-surface`;

/**
 * A card around a list whose rows have py-5. The extra padding makes the space
 * above the first row and below the last as wide as the sides.
 */
export const cardListClass = `${cardEdgeClass} px-5 sm:px-6 sm:py-1`;

/** A dashboard card, so every one has the same edges and padding. */
export const cardClass = `${cardEdgeClass} p-5 sm:p-6`;

/** The space between dashboard cards, beside and below each other. */
export const cardGapClass = "gap-4 sm:gap-6";
