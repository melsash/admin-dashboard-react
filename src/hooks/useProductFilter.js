import { useState, useMemo } from 'react'

export function useProductFilter(products) {
  const [search, setSearch]       = useState('')
  const [sortBy, setSortBy]       = useState('id')
  const [sortDir, setSortDir]     = useState('asc')
  const [filterCategory, setFilterCategory] = useState('All')
  const [priceMin, setPriceMin]   = useState('')
  const [priceMax, setPriceMax]   = useState('')
  const [filterStock, setFilterStock] = useState('All')

  const handleSort = (field) => {
    if (sortBy === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortBy(field); setSortDir('asc') }
  }

  const resetFilters = () => {
    setSearch(''); setFilterCategory('All')
    setPriceMin(''); setPriceMax(''); setFilterStock('All')
    setSortBy('id'); setSortDir('asc')
  }

  const filtered = useMemo(() => {
    return products
      .filter(p => {
        const matchSearch   = p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase())
        const matchCategory = filterCategory === 'All' || p.category === filterCategory
        const matchPriceMin = priceMin === '' || p.price >= +priceMin
        const matchPriceMax = priceMax === '' || p.price <= +priceMax
        const matchStock    = filterStock === 'All'
          || (filterStock === 'In Stock' && p.stock > 20)
          || (filterStock === 'Low Stock' && p.stock > 0 && p.stock <= 20)
          || (filterStock === 'Out of Stock' && p.stock === 0)
        return matchSearch && matchCategory && matchPriceMin && matchPriceMax && matchStock
      })
      .sort((a, b) => {
        const dir = sortDir === 'asc' ? 1 : -1
        return typeof a[sortBy] === 'string' ? a[sortBy].localeCompare(b[sortBy]) * dir : (a[sortBy] - b[sortBy]) * dir
      })
  }, [products, search, filterCategory, priceMin, priceMax, filterStock, sortBy, sortDir])

  return {
    filtered, search, setSearch, sortBy, sortDir, handleSort,
    filterCategory, setFilterCategory,
    priceMin, setPriceMin, priceMax, setPriceMax,
    filterStock, setFilterStock, resetFilters
  }
}