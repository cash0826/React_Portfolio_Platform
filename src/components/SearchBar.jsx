import {useState} from 'react'

export default function SearchBar( { onSearch } ) {
  const [query, setQuery] = useState('')
  
  const handleInputChange = (e) => {
    setQuery(e.target.value)
    onSearch(e.target.value)
  }

  return (
    <div className="search-input">
      <input type="text" placeholder="Search projects..." value={query} onChange={handleInputChange} />
    </div>
  )
} 

