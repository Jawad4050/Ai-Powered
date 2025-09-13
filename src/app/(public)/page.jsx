
"use client"
import React, { useRef } from 'react';
import Header from "@/components/Header"
import Hero from "@/components/Hero"
import Creative from "@/components/Creative"
import AIImageGenerator from "@/components/AIImageGenerator"
import Potential from "@/components/Potential"
import TrustedUsers from "@/components/TrustedUsers"
import Footer from "@/components/Footer"

const Home = () => {
  const creativeRef = useRef(null);

  const scrollToCreative = () => {
    if (creativeRef.current) {
      creativeRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  return (
    <div>
      <div className='lg:px-[55px] px-[20px] lg:py-[35px] py-[20px] pb-[90px] bg-[url(/images/hero/bgLines.svg)] bg-cover bg-center'>
        <Header onCreativeClick={scrollToCreative} />
        <Hero />
      </div>

      <div ref={creativeRef}>
        <Creative />
      </div>
      <AIImageGenerator />
      <Potential />
      <TrustedUsers />
      <Footer />
    </div>
  )
}

export default Home