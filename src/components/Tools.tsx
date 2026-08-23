import { Bot, Github, Sparkles, SquarePen } from 'lucide-react'
import { tools } from '@/data/tools'

const icons = [Bot, SquarePen, Sparkles, Github]

export function Tools() {
  return (
    <div className="block">
      <div className="tools-row">
        {tools.map((tool, index) => {
          const Icon = icons[index]
          return (
            <article key={tool.name} className="tool-card glass" data-reveal data-delay={String(index + 1)}>
              <div className="tool-mark">
                <Icon size={18} />
              </div>
              <div>
                <h3>{tool.name}</h3>
                <p>{tool.role}</p>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
