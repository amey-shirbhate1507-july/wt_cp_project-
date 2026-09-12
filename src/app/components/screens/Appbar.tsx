import React, { Suspense } from 'react'
import Navbar from '../sections/Navbar'

export default function Appbar() {
  return (
    <div>
      <Suspense fallback={null}>
        <Navbar/>
      </Suspense>
    </div>
  )
}
