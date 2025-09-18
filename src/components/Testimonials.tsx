import React from 'react'
import { testimonials } from '../lib/constants'
import ReviewCard from './ReviewCard'

const Testimonials = () => {
  return (
    <section id='testimonials' className='py-5 sm:py-20'>
      <h1 className='section-header'>Voices of <span className='text-violet-500'>Trust</span></h1>
      <div className='slider w-full h-[300px] overflow-hidden'>
        <div className='list'>
          {testimonials.map((testimonial, index) => (
            <ReviewCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials