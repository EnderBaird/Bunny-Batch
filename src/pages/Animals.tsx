import { useState } from "react"
import SearchBar from "../components/SearchBar"
import AnimalTypeFilter from "../components/AnimalTypeFilter"

function Animals() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterBy, setFilterBy] = useState("")
  const animals = [
    { id: "D001", name: "Hazel", type: "Doe", age: "2.5 yr" },
    { id: "D002", name: "Maple", type: "Doe", age: "2.0 yr" },
    { id: "D003", name: "Example Buck", type: "Buck", age: "2.0 yr" },
  ]
  const filteredAnimals = animals.filter((animal) => {
    const search = searchTerm.toLowerCase()
    const filter = filterBy.toLowerCase()
    return (
      animal.id.toLowerCase().includes(search) ||
      animal.name.toLowerCase().includes(search) ||
      animal.type.toLowerCase().includes(search) ||
      (filter === "" || animal.type.toLowerCase() === filter)
    )
  })
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Animals</h1>
      <p>Manage your breeding rabbits</p>
      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
      />
      <AnimalTypeFilter
        value={filterBy}
        onChange={setFilterBy} />
      <section className="mt-6 space-y-3">
        {filteredAnimals.map((animal) => (
          <div key={animal.id} className="rounded-lg border p-4">
            <h2 className="font-bold">
              {animal.id} — {animal.name}
            </h2>
            <p>
              {animal.type} | {animal.age}
            </p>
          </div>
        ))}
      </section>
    </div>
  )
}
export default Animals
