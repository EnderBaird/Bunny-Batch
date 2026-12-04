import { SquareCheck, Truck } from "lucide-react"
import Card from "../components/Card"
import TaskList from "../components/TaskList"
import RestaurantDelivery from "../components/RestaurantDelivery"

function Home() {
  return (
    <div className="p-6">
      <section className="flex flex-col items-center">
        <h1 className="text-3xl font-bold ">
          Dashboard
        </h1>
        <p>Rabbitry at a glance</p>
      </section>
      <section className="my-6 flex flex-col justify-center gap-4">
        <Card
          icon={<SquareCheck />}
          title="Todays Tasks"
          children={
            <TaskList tasks={["Feed the rabbits", "Clean the cages", "Check water supply"]} />
          } />
        <Card
          icon={<Truck />}
          title="Next Restaurant Deliveries"
          children={
            <RestaurantDelivery />
          } />
      </section>
    </div>
  )
}

export default Home
