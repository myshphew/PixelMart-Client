/** Ten of the logo's shapes, each drawn in a 100 by 100 square. */
const shapes = [
  "M0 100V10A10 10 0 0 1 10 0H100V100Z",
  "M0 0H100A100 100 0 0 1 0 100Z",
  "M0 0H90A10 10 0 0 1 100 10V100H0Z",
  "M100 0V100H0A100 100 0 0 1 100 0Z",
  "M0 0H100V100A100 100 0 0 1 0 0Z",
  "M0 0A100 100 0 0 1 100 100H0Z",
  "M50 0A50 50 0 0 1 50 100A50 50 0 0 1 50 0Z",
  "M0 0H100V90A10 10 0 0 1 90 100H0Z",
  "M0 100A100 100 0 0 1 100 0V100Z",
  "M0 0H100V90A10 10 0 0 1 90 100H0Z",
];

/** Who gets what from a sale. For a violet panel. */
export function SaleSplit() {
  return (
    <div>
      {/* One shape is 10%, so the split is to scale. */}
      <svg aria-hidden viewBox="0 0 540 210" className="w-full">
        {shapes.map((shape, index) => (
          <path
            key={index}
            d={shape}
            transform={`translate(${(index % 5) * 110} ${Math.floor(index / 5) * 110})`}
            className={index < 9 ? "fill-white" : "fill-sunshine"}
          />
        ))}
      </svg>
      <div className="mt-6 flex justify-between gap-4 font-semibold">
        <p>
          <span className="block text-4xl font-extrabold tracking-title">
            90%
          </span>{" "}
          You keep
        </p>
        <p className="text-end">
          <span className="block text-4xl font-extrabold tracking-title text-sunshine">
            10%
          </span>{" "}
          PixelMart keeps
        </p>
      </div>
    </div>
  );
}
