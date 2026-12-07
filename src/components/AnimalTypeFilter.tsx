type AnimalTypeFilterProps = {
  value: string;
  onChange: (value: string) => void;
};

function AnimalTypeFilter({ value, onChange }: AnimalTypeFilterProps) {
  return (
    <div className="flex mt-4 w-full rounded-lg border overflow-hidden">
      {" "}
      <button
        type="button"
        onClick={() => onChange("")}
        className={`flex-1 p-3 ${
          value === ""
            ? "bg-[var(--primary)] text-white"
            : "bg-[var(--offbackground)]"
        }`}
        aria-pressed={value === ""}
      >
        All
      </button>
      <button
        type="button"
        onClick={() => onChange("Doe")}
        className={`flex-1 p-3 ${
          value === "Doe"
            ? "bg-[var(--primary)] text-white"
            : "bg-[var(--offbackground)]"
        }`}
        aria-pressed={value === "Doe"}
      >
        Does
      </button>
      <button
        type="button"
        onClick={() => onChange("Buck")}
        className={`flex-1 p-3 ${
          value === "Buck"
            ? "bg-[var(--primary)] text-white"
            : "bg-[var(--offbackground)]"
        }`}
        aria-pressed={value === "Buck"}
      >
        Bucks
      </button>
    </div>
  );
}

export default AnimalTypeFilter;
