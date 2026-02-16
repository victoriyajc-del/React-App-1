import { useState, useCallback } from "react"

/**
 * Renders an array of strings passed in that can be filtered and added to as an
 * unordered list.
 * @returns Component
 */
export default function Sidebar({ initialMenuItems }) {
  let [newMenuItem, setNewMenuItem] = useState("")
  let [menuItems, setMenuItems] = useState(initialMenuItems)
  let [filter, setFilter] = useState("")

  
  let addMenuItem = useCallback(() => {
    const trimmed = newMenuItem.trim()
    if (!trimmed) return

    setMenuItems((prev) => [trimmed, ...prev])
    setNewMenuItem("")
  }, [newMenuItem])

  const filteredMenuItems = (() => {
    if (!filter.trim()) return menuItems

    const escaped = filter.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    const regex = new RegExp(escaped, "i")

    return menuItems.filter((item) => regex.test(item))
  })()

  return (
    <div>
      <input
        type="text"
        id="newMenuItemValue"
        value={newMenuItem}
        onChange={(event) => setNewMenuItem(event.target.value)}
      />
      <br />

      <button onClick={addMenuItem}>Add Item</button>

      <br />

      <input
        id="filter"
        type="text"
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
        placeholder="Filter by..."
      />

      <ul>
        {filteredMenuItems.map((item, index) => (
          <li key={`${item}-${index}`}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
