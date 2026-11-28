import { useSyncExternalStore } from 'react'

// The dishes a visitor hearts on the menu. Kept in this browser only, as a reminder for ordering.
const KEY = 'caprese:favourites'
const subs = new Set<() => void>()

function read(): string[] {
  try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : [] } catch { return [] }
}
let favs: string[] = read()

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(favs)) } catch { /* private mode: keep in memory */ }
  subs.forEach((f) => f())
}

export function toggleFav(name: string) {
  favs = favs.includes(name) ? favs.filter((x) => x !== name) : [...favs, name]
  save()
}
export function clearFavs() { favs = []; save() }

export const useFavs = () =>
  useSyncExternalStore((cb) => { subs.add(cb); return () => { subs.delete(cb) } }, () => favs, () => favs)
