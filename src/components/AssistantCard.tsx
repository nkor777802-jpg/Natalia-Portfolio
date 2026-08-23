export function AssistantCard({ title, text }: { title: string; text: string }) {
  return (
    <article className="assistant-card glass">
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  )
}
