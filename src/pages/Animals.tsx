import { useState } from "react";
import SearchBar from "../components/SearchBar";
import AnimalTypeFilter from "../components/AnimalTypeFilter";
import { ChevronRight } from "lucide-react";

function Animals() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterBy, setFilterBy] = useState("");
  const animals = [
    { id: "D001", name: "Hazel", type: "Doe", age: "2.5 yr" },
    { id: "D002", name: "Maple", type: "Doe", age: "2.0 yr" },
    { id: "D003", name: "Example Buck", type: "Buck", age: "2.0 yr" },
  ];
  const filteredAnimals = animals.filter((animal) => {
    const search = searchTerm.toLowerCase();
    const filter = filterBy.toLowerCase();
    const matchesSearch =
      animal.id.toLowerCase().includes(search) ||
      animal.name.toLowerCase().includes(search) ||
      animal.type.toLowerCase().includes(search);
    const matchesFilter = filter === "" || animal.type.toLowerCase() === filter;
    return matchesSearch && matchesFilter;
  });
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Animals</h1>
      <p>Manage your breeding rabbits</p>
      <AnimalTypeFilter value={filterBy} onChange={setFilterBy} />
      <SearchBar value={searchTerm} onChange={setSearchTerm} />
      <section className="mt-4 space-y-3">
        {filteredAnimals.map((animal) => (
          <div
            key={animal.id}
            className="rounded-lg border p-4 shadow-md bg-[var(--offbackground)] flex items-center gap-4"
          >
            <div className="min-w-0 flex-1">
              <h2 className="font-bold">
                {animal.id} — {animal.name}
              </h2>
              <p>
                {animal.type} | {animal.age}
              </p>
            </div>
            <ChevronRight className="shrink-0" />
          </div>
        ))}
      </section>
    </div>
  );
}
export default Animals;
