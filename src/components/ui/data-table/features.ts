import { RankingInfo, rankItem } from "@tanstack/match-sorter-utils"
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_equals,
  globalFilteringFeature,
  metaHelper,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
} from "@tanstack/react-table"

type ColumnMeta = {
  className?: string
  cell?: string
  displayName?: string
}

type FilterMeta = {
  itemRank: RankingInfo
}

type FilterRow = { getValue: (columnId: string) => unknown }

export const fuzzyFilter = (
  row: FilterRow,
  columnId: string,
  filterValue: string,
  addMeta?: (meta: FilterMeta) => void,
) => {
  const itemRank = rankItem(row.getValue(columnId), filterValue)

  addMeta?.({ itemRank })

  return itemRank.passed
}

// The built-in `arrIncludesSome` of TanStack Table v9 only matches cells that
// hold an array. This keeps the v8 behavior, which also matches string cells.
const arrIncludesSome = Object.assign(
  (row: FilterRow, columnId: string, filterValue: unknown[]) => {
    const value = row.getValue(columnId) as string | unknown[] | null
    return filterValue.some((item) => value?.includes(item as never))
  },
  {
    autoRemove: (value?: unknown[] | string | null) => !value?.length,
  },
)

// TanStack Table v9 only exposes the APIs of features registered here.
export const features = tableFeatures({
  columnFilteringFeature,
  columnVisibilityFeature,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns: { arrIncludesSome, equals: filterFn_equals, fuzzy: fuzzyFilter },
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    datetime: sortFn_datetime,
    text: sortFn_text,
  },
  columnMeta: metaHelper<ColumnMeta>(),
  filterMeta: metaHelper<FilterMeta>(),
})

export type Features = typeof features
