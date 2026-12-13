/**
 * The "G_" mark, drawn on a 32 × 32 grid. app/icon.svg is a static file and
 * repeats these numbers, so change the two together.
 */
export const mark = {
  /**
   * A squared G, stroked. Its edges fall on even numbers, so they land on whole
   * pixels in a 16px tab icon.
   */
  g: "M18 8H9Q6 8 6 11V21Q6 24 9 24H13Q16 24 16 21V16H10",
  stroke: 4,
  underscore: { x: 20, y: 22, width: 8, height: 4 },
  /** Cropped to the shape, for use without a tile. */
  tightViewBox: "4 6 24 20",
};
