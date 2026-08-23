export function ProcessChain({ steps }: { steps: readonly string[] }) {
  return (
    <ol className="process-chain">
      {steps.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  )
}
