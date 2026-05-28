import React from 'react'

const bookCart = (props) => {
  return (
    <div>
        <h2>{props.name}</h2>
          <p>{props.img}</p>
        <p>{props.namebook}</p>
        <p>{props.Releasedate}</p>
        <small>{props.naem}</small>

    </div>
  )
}

export default bookCart