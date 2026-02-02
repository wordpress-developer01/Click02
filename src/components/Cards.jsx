import React from 'react'
import { Card } from './Card'


export const Cards = ({ cards, onAdd}) => {
  return (
    <div>
       <div className='text-3xl flex flex-col gap-4'>
         {cards.map((item) => (
          <Card key={item.id} item={item} onAdd={onAdd} />
         ))}
       </div>
    </div>
  )
}
