import React from 'react'

const Blogpage = ({params}) => {

    const { id } = params
  return (
    <div>
      The Blog id is:{id}
    </div>
  )
}

export default Blogpage
