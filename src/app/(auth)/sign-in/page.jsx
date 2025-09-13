import Image from 'next/image'
import React from 'react'
import logo from "../../../../public/images/logo.svg"
import Mockup from "../../../../public/images/signIn.svg"
import Link from 'next/link';
const SignIn = () => {
  return (
    <div className={`w-full flex h-screen`}>
      <div className='lg:w-[50%] lg:block hidden bg-[url(/images/authBg.svg)] bg-cover bg-center'>
        <div className='flex flex-col h-full py-[52px]'>
          <div className='h-[33px]'>
            <Image src={logo} alt='' width={103} height={33} className='bg-white py-1 mx-auto rounded-[8px]' />
          </div>
          <div className='flex-1 flex items-center justify-end my-8 ps-[80px]'>
            <Image src={Mockup} alt='' width={760} height={180} className='w-full h-[510px] object-cover object-top-left' />
          </div>
          <div className='text-center h-[148px]'>
            <h3 className='text-[24px] text-white font-madimi'>Generador de Imácenes</h3>
            <hr className='block mt-[22px] mb-[18px] mx-auto rounded-[20px] w-[80px] h-[7px] bg-white border-none' />
            <p className='text-[14px] text-[rgb(255,255,255,75%)]'>Desarrolla Contenido Detallado y Valioso con Nuestra <br />Ayuda, Mejorando Así La Profundidad y la Calidad de Tus <br /> Artículos </p>
          </div>
        </div>
      </div>
      <div className='lg:w-[50%] w-full flex flex-col'>
        <div>
          <h1 className='text-[25px] text-[#1C0038] text-center mt-[52px]'>Ia para marketing <span className='text-[#FFBB32]'>en español</span></h1>
        </div>
        <div className='text-center my-auto lg:px-[135px] px-[25px]'>
          <hr className='block mt-[22px] mb-[18px] mx-auto rounded-[20px] w-[26px] h-[7px] bg-black border-none' />
          <h3 className='text-[25px] font-madimi'>Iniciar sesión</h3>
          <p className='text-[16px] text-[#758198] mt-[8px] mb-[34px]'>La página que está intentando ver solo está disponible para<br />usuarios registrados .</p>
          <div className='bg-[#F3F4F6] px-[22px] py-[13px] text-start rounded-[15px]'>
            <label htmlFor="email" className='block font-madimi text-[#16003F] text-[13px]'>Dirección de correo electrónico</label>
            <input type="text" name="email" className='block border-none outline-none text-[16px] placeholder:text-[#E3E6EA] w-full' placeholder='muestra@gmail . com' />
          </div>
          <div className='bg-[#F3F4F6] px-[22px] py-[13px] text-start rounded-[15px] mt-[27px]'>
            <label htmlFor="email" className='block font-madimi text-[#16003F] text-[13px]'>Contraseña</label>
            <input type="password" name="password" className='block border-none outline-none text-[16px] placeholder:text-[#E3E6EA] w-full' placeholder='' />
          </div>
          <button className='bg-[#16003F] py-[18px] font-poppins font-extrabold! w-full rounded-[15px] mt-[94px] text-white'>Iniciar sesión</button>
        </div>
        <div>
          <span className="text-[#152A51] block mb-[52px] text-center">Tiene problemas?<Link href="/sign-up" className='font-extrabold underline'> Contáctenos</Link></span>
        </div>
      </div>
    </div>
  )
}

export default SignIn