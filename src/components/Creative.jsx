import Image from 'next/image'
import React from 'react'
import Icon1 from "@/../public/images/creative/content-creator.svg"
import Image1 from "@/../public/images/creative/image1.svg"
import CardItem from "@/components/CardItem"

const Creative = () => {
    const CreativeCard = [
        {
            id: 1,
            title: "Blogs y artículos",
            description: "Crea contenido detallado y valioso para tu blog con ayuda de nuestra lA especializada.",
            icon: "/images/creative/blogging.svg",
            image: "/images/creative/image1.svg",
            bgColor: "#FFBB32",
            textColor: "#000000",
            iconBg:"white"
        },
        {
            id: 2,
            title: "Generador de Imágenes",
            description: "Crea imágenes profesionales para tu marca a partir de simples descripciones de texto.",
            icon: "/images/creative/image.svg",
            image: "/images/creative/img2.svg",
            bgColor: "#FFBB32",
            textColor: "#000000",
            iconBg:"white"
        },
        {
            id: 3,
            title: "Redes Sociales",
            description: "Genera posts cautivadores para Instagram, Facebook, WhatsApp y más plataformas",
            icon: "/images/creative/diversity.svg",
            image: "/images/creative/img3.svg",
            bgColor: "#FFBB32",
            textColor: "#000000",
            iconBg:"white"
        },
        {
            id: 4,
            title: "Email Marketing",
            description: "Diseña correos efectivos que incrementen la tasa de apertura y conversión.",
            icon: "/images/creative/email-marketing.svg",
            image: "/images/creative/img4.svg",
            bgColor: "#FFBB32",
            textColor: "#000000",
            iconBg:"white"
        },
        {
            id: 5,
            title: "Contenido Web",
            description: "Optimiza textos para tu sitio web, landing pages y tiendas online.",
            icon: "/images/creative/content-creator.svg",
            image: "/images/creative/img5.svg",
            bgColor: "#FFBB32",
            textColor: "#000000",
            iconBg:"white"
        },
        {
            id: 6,
            title: "Diseño Visual",
            description: "Convierte tus ideas en elementos visuales atractivos para cualquier plataforma digital.",
            icon: "/images/creative/content.svg",
            image: "/images/creative/img6.svg",
            bgColor: "#FFBB32",
            textColor: "#000000",
            iconBg:"white"
        },
    ]
    return (
        <div className='text-center bg-[url("/images/creative/bg.svg")] bg-cover bg-center lg:py-[80px] py-[40px]'>
            <h3 className='lg:text-[38px] text-[28px] text-white font-madimi'>¿Cómo desbloqueará UpEdu tu potencial creativo?</h3>
            <hr className='block mt-[37px] mx-auto rounded-[20px] w-[99px] h-[10px] bg-white border-none' />
            <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-[32px] mt-[80px] lg:px-[230px] px-[30px]'>
                {CreativeCard.map((items, index) => (
                    <CardItem key={index} item={items} />
                ))}
            </div>
        </div>
    )
}

export default Creative