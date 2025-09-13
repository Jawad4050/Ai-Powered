"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import logo from "../../../../public/images/logo.svg"
import Mockup from "../../../../public/images/signUp.svg"
import Link from 'next/link';
const SignUp = () => {
  const [isChecked, setIsChecked] = useState(false);
  return (
    <div className={`w-full flex h-screen`}>
      <div className='lg:w-[50%] lg:block hidden bg-[url(/images/authBg.svg)] bg-cover bg-center'>
        <div className='flex flex-col h-full py-[52px]'>
          <div className='h-[33px]'>
            <Image src={logo} alt='' width={103} height={33} className='mx-auto rounded-[8px]' />
          </div>
          <div className='flex-1 flex items-center justify-end my-8 ps-[80px]'>
            <Image src={Mockup} alt='' width={760} height={180} className='w-full h-[510px] object-cover object-top-left' />
          </div>
          <div className='text-center h-[148px]'>
            <h3 className='text-[24px] text-white font-madimi'>Generador de Imácenes</h3>
            <hr className='block mt-[22px] mb-[18px] mx-auto rounded-[20px] w-[80px] h-[7px] bg-white border-none' />
            <p className='text-[14px] text-[rgb(255,255,255,75%)]'>Crea imágenes profesionales para tu marca un partir de <br />simples descripciones de texto.</p>
          </div>
        </div>
      </div>
      <div className='lg:w-[50%] w-full flex flex-col'>
        <div className='text-center lg:px-[135px] px-[25px] my-auto'>
          <div>
            <h1 className='text-[25px] mb-0 text-[#1C0038] text-center leading-[30px]'>Crear correos electrónicos y<br />contenido<span className='text-[#FFBB32]'> 10 veces más rápido</span><br />con AI</h1>
          </div>
          <hr className='block my-[22px] mx-auto rounded-[20px] w-[86px] h-[7px] bg-black border-none' />
          <p className='text-[13px] text-[#758198] mt-[8px] lg:mb-[24px] mb-[10px]'>Únase ahora para generar correos electrónicos, imágenes y texto impresionantes en segundos, impulsados ​​por inteligencia artificial de vanguardia .</p>
          <div className="flex items-center gap-[22px]">
            <div className='bg-[#F3F4F6] w-full px-[14px] py-[9px] text-start rounded-[15px]'>
              <label htmlFor="email" className='block font-madimi text-[#16003F] text-[13px]'>Nombre de pila</label>
              <input type="text" name="firstname" className='block border-none outline-none text-[16px] placeholder:text-[#E3E6EA] w-full' placeholder='@Davidsmith' />
            </div>
            <div className='bg-[#F3F4F6] w-full px-[14px] py-[9px] text-start rounded-[15px]'>
              <label htmlFor="email" className='block font-madimi text-[#16003F] text-[13px]'>Apellido</label>
              <input type="text" name="lastname" className='block border-none outline-none text-[16px] placeholder:text-[#E3E6EA] w-full' placeholder='@Davidsmith' />
            </div>
          </div>
          <div className='bg-[#F3F4F6] px-[14px] py-[9px] text-start rounded-[15px] mt-[27px]'>
            <label htmlFor="email" className='block font-madimi text-[#16003F] text-[13px]'>Dirección de correo electrónico</label>
            <input type="text" name="email" className='block border-none outline-none text-[16px] placeholder:text-[#E3E6EA] w-full' placeholder='muestra@gmail.com' />
          </div>
          <div className='bg-[#F3F4F6] px-[14px] py-[9px] text-start rounded-[15px] mt-[27px]'>
            <label htmlFor="email" className='block font-madimi text-[#16003F] text-[13px]'>Contraseña</label>
            <input type="password" name="password" className='block border-none outline-none text-[16px] placeholder:text-[#E3E6EA] w-full' placeholder='' />
          </div>
          <div className='bg-[#F3F4F6] px-[14px] py-[9px] text-start rounded-[15px] mt-[27px]'>
            <label htmlFor="email" className='block font-madimi text-[#16003F] text-[13px]'>Contraseña</label>
            <input type="password" name="password" className='block border-none outline-none text-[16px] placeholder:text-[#E3E6EA] w-full' placeholder='' />
          </div>
          <div className='flex border-y-1 border-[#EFEFEF] gap-3 my-3 py-4'>
            <div>
            <input
              type="checkbox"
              checked={isChecked}
              onChange={(e) => setIsChecked(e.target.checked)}
            />
            </div>
            <div>
              <p className='text-[13px] tracking-[.3px] text-start text-[#758198]'>Reconozco que he leído y acordado para los términos de uso   .   Debe usar este servicio de manera responsable y ética . Esta plataforma está alimentada por inteligencia artificial y está diseñado para ayudar a los usuarios a generar correos electrónicos, texto e imágenes hasta 10x más rápido </p>
            </div>
          </div>
          <button className='bg-[#16003F] py-[18px] font-poppins font-extrabold! w-full rounded-[15px] mt-[14px] text-white'>Continuar</button>
          <div>
            <span className="text-[#152A51] block mb-[20px] text-center mt-4">¿Ya tienes una cuenta? <Link href="/sign-in" className='font-extrabold underline'>Iniciar sesión</Link></span>
          </div>
        </div>

      </div>
    </div>
  )
}

export default SignUp