import React from 'react'
import Icon1 from "../../public/images/trustedUsers/img1.svg"
import Icon2 from "../../public/images/trustedUsers/img2.svg"
import Icon3 from "../../public/images/trustedUsers/img3.svg"
import Image from 'next/image'

const TrustedUsers = () => {
    return (

        <div className='lg:py-[80px] py-[40px] lg:px-[280px] bg-[url(/images/hero/bgLines.svg)] bg-cover bg-center'>
            <h3 className='lg:text-[38px] text-[28px] text-black text-center font-madimi'>Miles de profesionales y equipos ya usan UpEdu</h3>
            <hr className='block mt-[37px] mx-auto rounded-[20px] w-[99px] h-[10px] bg-[#180034] border-none mb-[30px]' />
            <p className='mb-[74px] text-center'>Unete a nuestra creciente comunidad de profesionales que están transformando su<br />productividad y creatividad con inteligencia artificial.</p>
            <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-[52px] px-[20px]'>
                <div className='rounded-[26px] bg-[#F1EFF8] p-[16px] shadow-[1.18px_1.18px_6px_0px_rgb(0,0,0,25%)]'>
                    <div className='border-1 border-[#190034] pt-[43px] pb-[27px] px-[45px] rounded-[26px] text-center'>
                        <div className='bg-[#190034] mb-[25px] lg:w-[97px] lg:h-[97px] w-[70px] h-[70px] lg:p-0 p-4 mx-auto rounded-full flex items-center justify-center'>
                            <Image src={Icon1} alt='' width={50} height={50} />
                        </div>
                        <span className='block font-poppins font-extrabold! text-[#1C0038] text-[40px] mt-[25px] mb-[8px]'>+2500</span>
                        <p className='text-[16px]'>Genera textos e imágenes 10 veces para Latinoamérica</p>
                    </div>
                </div>
                <div className='rounded-[26px] bg-[#F1EFF8] p-[16px] shadow-[1.18px_1.18px_6px_0px_rgb(0,0,0,25%)]'>
                    <div className='border-1 border-[#190034] pt-[43px] pb-[27px] px-[45px] rounded-[26px] text-center'>
                        <div className='bg-[#190034] mb-[25px] lg:w-[97px] lg:h-[97px] w-[70px] h-[70px] lg:p-0 p-4 mx-auto rounded-full flex items-center justify-center'>
                            <Image src={Icon2} alt='' width={50} height={50} />
                        </div>
                        <span className='block font-poppins font-extrabold! text-[#1C0038] text-[40px] mt-[25px] mb-[8px]'>+500k</span>
                        <p className='text-[16px]'>Genera textos e imágenes 10 veces para Latinoamérica</p>
                    </div>
                </div>
                <div className='rounded-[26px] bg-[#F1EFF8] p-[16px] shadow-[1.18px_1.18px_6px_0px_rgb(0,0,0,25%)]'>
                    <div className='border-1 border-[#190034] pt-[43px] pb-[27px] px-[45px] rounded-[26px] text-center'>
                        <div className='bg-[#190034] mb-[25px] lg:w-[97px] lg:h-[97px] w-[70px] h-[70px] lg:p-0 p-4 mx-auto rounded-full flex items-center justify-center'>
                            <Image src={Icon3} alt='' width={50} height={50} />
                        </div>
                        <span className='block font-poppins font-extrabold! text-[#1C0038] text-[40px] mt-[25px] mb-[8px]'>98%</span>
                        <p className='text-[16px]'>Genera textos e imágenes 10 veces para Latinoamérica</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TrustedUsers