import { useCallback, useMemo } from 'react'

export function useDictionary(_dictType: string) {
  const items: { label: string; value: string | number; color?: string }[] = []

  const getLabel = useCallback(
    (value: string | number): string => {
      const item = items.find((i) => String(i.value) === String(value))
      return item?.label ?? String(value)
    },
    [items]
  )

  const getColor = useCallback(
    (value: string | number): string | undefined => {
      const item = items.find((i) => String(i.value) === String(value))
      return item?.color
    },
    [items]
  )

  const options = useMemo(
    () => items.map((item) => ({ label: item.label, value: item.value })),
    [items]
  )

  return { items, isLoading: false, getLabel, getColor, options }
}
