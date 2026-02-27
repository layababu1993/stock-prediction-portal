import React from 'react'
import Button from './Button'

const main = () => {
  return (
    <>
        <div className='container'>
          <div className='p-5 text-center bg-light-dark rounded-3'> 
            <h1 className='text-light'>Stock Prediction Portal</h1>
            <p className='text-light lead'>Introducing Copywriter Pro—the ultimate writing tool designed to elevate your content with precision, clarity, and impact. Whether you’re drafting newsletters, refining website copy, or creating thought leadership pieces, Copywriter Pro empowers you to craft professional, high-end content with ease. Tailored for elite writing needs, it offers advanced refinement for tone, structure, and message delivery, ensuring your content resonates with your target audience. Perfect for writers at any level, Copywriter Pro provides expert-level guidance to help you achieve polished, compelling results across any platform. ​Multi-language support.</p>
            <Button text="Get Started" class="btn-outline-info"/>
          </div>
        </div>
    
    </>
  )
}

export default main