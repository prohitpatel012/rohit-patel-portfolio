'use client'

import React from 'react'
import {easeInOut, motion} from 'motion/react'

function AnimatedCards() {
  return (
    <motion.div className='bg-white p-6 rounded-xl shadow-xl'
    initial= {{
        opacity:0,
        y:100
    }}
    animate = {{
        y:0,
        opacity:1
    }}
    transition={{
        duration : 1,
        ease: easeInOut
    }}
    >
        <h2 className='text-xl font-bold'>Motion Cards</h2>
        <p className='text-gray-500 mt-2'>This Cards will be animated when page Loads</p>
    </motion.div>
  )
}

export default AnimatedCards