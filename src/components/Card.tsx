import type { ReactNode } from "react"

type CardProps = {
  icon?: ReactNode
  title: string
  children: ReactNode

}

function Card({ icon, title, children }: CardProps) {
  return (
    <section className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--offbackground)] shadow-md">
      <div className="flex items-center border-b border-[var(--border)] bg-[var(--surface)] p-1">
        {icon}
        <h2 className="p-4 text-xl font-semibold">
          {title}
        </h2>
      </div>

      <div className="p-4">
        {children}
      </div>
    </section>
  )
}

export default Card
