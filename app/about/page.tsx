import React from 'react'
import Image from 'next/image'

const AboutPage = () => {
  return (
    <div>
        <h1>AboutPage</h1>
        <Image src="https://images.unsplash.com/photo-1770037367722-5444567fcb52"
        alt="Image" width={500} height={300}></Image>
    </div>
  )
}

export default AboutPage