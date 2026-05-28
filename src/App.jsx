import React from 'react'
import bookCart from './components/bookCart'
import books from './data/books'

const App = () => {
  return (
    <div>
      <h1>ข้อมูลบัตรนักเรียน</h1>
      <bookCart/>
      {books.map((std) =>(
        <books
        key={std.id}
        name={std.name}
        img={std.img}
        Subjects={std.namebook}
        skill={std.skill}
        />
      ))}
    </div>
  )
}

export default App