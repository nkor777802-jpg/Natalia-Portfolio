import { categories, type CategoryId } from '@/data/site'

export function CategoryNavigation({
  active,
  onChange,
}: {
  active: CategoryId
  onChange: (id: CategoryId) => void
}) {
  return (
    <div className="category-nav" role="tablist" aria-label="Категории проектов">
      <button
        type="button"
        role="tab"
        aria-selected={active === 'all'}
        className={active === 'all' ? 'is-active' : ''}
        onClick={() => onChange('all')}
      >
        Все решения
      </button>
      {categories.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          role="tab"
          aria-selected={active === item.id}
          className={active === item.id ? 'is-active' : ''}
          onClick={() => onChange(item.id)}
        >
          <span>{item.index}</span>
          {item.label}
        </a>
      ))}
    </div>
  )
}
