import { AnimatePresence } from 'motion/react'
import React, { Children } from 'react'

function PageTransition({children} : {children : React.ReactNode}) {
  return (
    <AnimatePresence mode='wait'>{children}</AnimatePresence>
  )
}

export default PageTransition