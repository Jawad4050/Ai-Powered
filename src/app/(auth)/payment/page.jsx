"use client";
import Image from 'next/image'
import React, { useState } from 'react'
import logo from "../../../../public/images/logo.svg"
import Link from 'next/link'

const Payment = () => {
  const [selectedOption, setSelectedOption] = useState("option1");
  const [isChecked, setIsChecked] = useState(false);
  return (

    <div className={`w-full flex h-screen`}>
      <div className='lg:w-[50%] lg:block hidden bg-[url(/images/authBg.svg)] bg-cover bg-center'>
        <div className='flex flex-col h-full py-[32px]'>
          <div className='h-[33px]'>
            <Image src={logo} alt='' width={103} height={33} className='mx-auto rounded-[8px]' />
          </div>
          <div className='mt-35px lg:px-[150px] px-[30px]'>
            <h1 className='text-[32px] mt-5 text-white text-center'>Planes y precios</h1>
            <div className='mt-[25px] text-white text-16px mb-[25px] flex items-center justify-center'>
              <span className='block'>PAGO MENSUAL</span>
              <span className='block'>PAGO ANUAL</span>
            </div>
            <div className='bg-white rounded-[12px]'>
              <div className='border-b-1 border-[#D8D8D8] px-[28px] py-[14px] flex items-center'>
                <div>
                  <div className="flex items-center">
                      <input checked={selectedOption === "option3"}  type="radio" value="option3" onChange={(e) => setSelectedOption(e.target.value)} name="default-radio" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"/>
                  </div>
                </div>
                <div className='ms-[18px]'>
                  <h5 className='mb-0 text-[14px] font-extrabold'>Profesional</h5>
                </div>
                <div className='ms-auto'>
                  <span className='block text-black text-[20px] font-extrabold'>15€ <span className='text-[#949494] text-[14px] font-light'>/mes</span></span>
                </div>
              </div>
              <div>
                <p className='p-0 text-[14px] text-[#636363] px-[51px] py-[19px]'>Freelancers, creadores de contenido y emprendedores listos para aprovechar la Inteligencia Artificial Generativa en su día a día, adoptando su propia Voz de Marca.</p>
              </div>
            </div>
            <div className='bg-[#FFBB32] rounded-[12px] my-[24px]'>
              <div className='border-b-1 border-[rgb(255,255,255,75%)] px-[28px] py-[14px] flex items-center'>
                <div className="flex items-center">
                    <input checked={selectedOption === "option1"}  type="radio" value="option1" name="default-radio" onChange={(e) => setSelectedOption(e.target.value)} className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"/>
                </div>
                <div className='ms-[18px]'>
                  <h5 className='mb-0 text-[14px] font-extrabold'>Equipo</h5>
                </div>
                <div className='ms-auto'>
                  <span className='block text-black text-[20px] font-extrabold'>39€ <span className='text-black text-[14px] font-light!'>/mes</span></span>
                </div>
              </div>
              <div>
                <p className='p-0 text-[14px] text-black px-[51px] py-[19px]'>Para equipos de marketing pequeños que necesitan generar, crear y adaptar contenido para múltiples campañas orientadas a resultados empresariales.</p>
              </div>
            </div>
            <div className='bg-white rounded-[12px] border-2 border-white overflow-hidden'>
              <div className='border-b-1 border-[#D8D8D8] px-[28px] py-[14px] flex items-center'>
                <div className="flex items-center">
                    <input checked={selectedOption === "option2"}  type="radio" value="option2" name="default-radio" onChange={(e) => setSelectedOption(e.target.value)} className="w-4 h-4 text- -600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"/>
                </div>
                <div className='ms-[18px]'>
                  <h5 className='mb-0 text-[14px] font-extrabold'>Empresa</h5>
                </div>
                <div className='ms-auto'>
                  <span className='block text-black text-[20px] font-extrabold'>15€ <span className='text-[#949494] text-[14px] font-light'>/mes</span></span>
                </div>
              </div>
              <div>
                <p className='p-0 text-[14px] text-[#636363] px-[51px] py-[19px]'>Departamentos y organizaciones que requieren una plataforma de IA segura, escalable y personalizable, que alinee a su equipo.</p>
              </div>
              <div className='flex items-center justify-between py-[16px] px-[26px] bg-[#16003F]'>
                <div>
                  <span className='font-extrabold text-[14px] text-white'>Precio personalizado</span>
                </div>
                <div>
                  <Link href="" className='text-[#FFBB32] underline font-extrabold text-[14px]'>Contactor con ventas</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='lg:w-[50%] w-full flex flex-col'>
        <div className='my-auto lg:px-[135px] px-[25px]'>
          <h3 className='text-[25px] font-extrabold mb-[30px]'>Pagar con Stripe</h3>
          <div className='mb-[20px]'>
            <label htmlFor="email" className='block font-inter text-[#484848] font-extrabold! text-[15px] mb-[8px]'>Correo electrónico</label>
            <input type="text" name="email" className='block border-1 border-[#C0C0C0] outline-none text-[14px] py-[14px] px-[14px] rounded-[12px] placeholder:text-[#7F7F7F] w-full' placeholder='muestra@gmail.com' />
          </div>
          <div className='mb-[20px]'>
            <label htmlFor="name" className='block font-inter text-[#484848] font-extrabold! text-[15px] mb-[8px]'>Nombre en la tarjeta</label>
            <input type="text" name="name" className='block border-1 border-[#C0C0C0] outline-none text-[14px] py-[14px] px-[14px] rounded-[12px] placeholder:text-[#7F7F7F] w-full' placeholder='John Smith' />
          </div>
          <div className='mb-[20px]'>
            <label htmlFor="name" className='block font-inter text-[#484848] font-extrabold! text-[15px] mb-[8px]'>Detalles de la tarjeta</label>
            <div>
              <input type="text" name="name" className='block border-1 border-[#C0C0C0] outline-none text-[14px] py-[14px] px-[14px] rounded-[12px_12px_0px_0px] placeholder:text-[#7F7F7F] w-full' placeholder='1234 1234 1234 1234' />
              <div className='flex'>
                <input type="text" name="name" className='block border-1 border-t-0 border-[#C0C0C0] outline-none text-[14px] py-[14px] px-[14px] rounded-[0px_0px_0px_12px] placeholder:text-[#7F7F7F] w-full' placeholder='Mm/yy' />
                <input type="text" name="name" className='block border-1 border-t-0 border-l-0 border-[#C0C0C0] outline-none text-[14px] py-[14px] px-[14px] rounded-[0px_0px_12px_0px] placeholder:text-[#7F7F7F] w-full' placeholder='CVC' />
              </div>
            </div>
          </div>
          <div className='mb-[20px]'>
            <label htmlFor="name" className='block font-inter text-[#484848] font-extrabold! text-[15px] mb-[8px]'>Dirección de Envio</label>
            <div>
              <div className='flex'>
                <input type="text" name="name" className='block border-1 border-b-0 border-[#C0C0C0] outline-none text-[14px] py-[14px] px-[14px] rounded-[12px_0px_0px_0px] placeholder:text-[#7F7F7F] w-full' placeholder='Nombre completo' />
                <input type="text" name="name" className='block border-1 border-b-0 border-l-0 border-[#C0C0C0] outline-none text-[14px] py-[14px] px-[14px] rounded-[0px_12px_0px_0px] placeholder:text-[#7F7F7F] w-full' placeholder='País' />
              </div>
              <div className='flex'>
                <input type="text" name="name" className='block border-1 border-[#C0C0C0] outline-none text-[14px] py-[14px] px-[14px] rounded-[0px_0px_0px_12px] placeholder:text-[#7F7F7F] w-full' placeholder='Ciudad' />
                <input type="text" name="name" className='block border-1 border-l-0 border-[#C0C0C0] outline-none text-[14px] py-[14px] px-[14px] rounded-[0px_0px_12px_0px] placeholder:text-[#7F7F7F] w-full' placeholder='Postal' />
              </div>
            </div>
          </div>
          <div className='flex gap-[10px] border-1 border-[#C0C0C0] py-[19px] px-[18px] rounded-[12px]'>
            <div>
            <input
              type="checkbox"
              checked={isChecked}
              onChange={(e) => setIsChecked(e.target.checked)}
            />
            </div>
            <div>
              <span className='block text-[15px] font-inter'>Guarde de forma segura mi información para el pago de 1 clic</span>
              <span className='block text-[13px] text-[#A0A0A0]'>Pagar más rápido en Dolens y en todas partes se acepta el enlace</span>
            </div>
          </div>
          <button className='bg-[#16003F] py-[18px] font-poppins font-extrabold! w-full rounded-[15px] mt-[24px] text-white'>Suscribir</button>
        </div>
      </div>
    </div>
  )
}

export default Payment