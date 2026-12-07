import { Search } from "lucide-react"

type SearchBarProps = {
  value: string
  onChange: (value: string) => void
}

function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="flex items-center mt-4 w-full rounded-lg border p-2 bg-[var(--offbackground)]">
      <Search className="mr-3" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        type="text"
        placeholder="Search by name or ID"
        className="w-full border-none bg-transparent focus:outline-none"
      />
    </div>
  )
}
export default SearchBar
