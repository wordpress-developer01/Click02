import React from 'react'

export const Card = ({ item, onAdd}) => {
  return (
    
        <div>
      <h3>{item.name}</h3>
      <p>{item.desc}</p>
      <button onClick={() => onAdd(item)}>Click</button>
    </div>
    
  )
}
