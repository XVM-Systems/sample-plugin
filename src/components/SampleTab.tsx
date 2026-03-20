type UseStateFn = <T>(initial: T) => [T, (value: T) => void]
type UseMemoFn = <T>(fn: () => T, deps: unknown[]) => T

interface SampleTabProps {
  useState: UseStateFn
  useMemo: UseMemoFn
}

export function SampleTab({ useState, useMemo }: SampleTabProps) {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('Developer')

  const greeting = useMemo(() => {
    return `Hello, ${name}!`
  }, [name])

  const doubled = useMemo(() => {
    return count * 2
  }, [count])

  return (
    <div className="sample-tab">
      <h2>Sample Tab Component</h2>

      <div className="sample-tab__greeting">
        <p>{greeting}</p>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
      </div>

      <div className="sample-tab__counter">
        <p>Count: {count}</p>
        <p>Doubled: {doubled}</p>
        <div className="sample-tab__buttons">
          <button onClick={() => setCount((c) => c + 1)}>+</button>
          <button onClick={() => setCount((c) => c - 1)}>-</button>
          <button onClick={() => setCount(0)}>Reset</button>
        </div>
      </div>
    </div>
  )
}
