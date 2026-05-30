type HeaderProps = {
  title: string
}

export function Header({ title }: HeaderProps) {
  return (
    <header className="h-16 border-b border-zinc-800 px-6 flex items-center justify-between bg-surface-page shrink-0">
      <h1 className="text-xl font-semibold text-white">{title}</h1>
      <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-medium select-none">
        B
      </div>
    </header>
  )
}
