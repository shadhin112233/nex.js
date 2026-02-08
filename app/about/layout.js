import React from 'react'
import Link from 'next/link'

function layout({children}) {
  return (
    <div>
        <nav className='mt-10'>
          <ul className="flex gap-6">
            <li>
                <Link href="/about/mission">Mission</Link>
                </li>
            <li>
                <Link href="/about/vission"> Vission </Link>
                </li>
          </ul>
          
        </nav>
        {children}
      
    </div>
  )
}

export default layout
