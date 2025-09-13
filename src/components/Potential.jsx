import React from 'react'
import CardItem from "@/components/CardItem"

const Potential = () => {
    const CreativeCard = [
        {
            id: 1,
            title: "Aumenta las conversiones de anuncios",
            description: "Crea contenido detallado y valioso para tu blog con ayuda de nuestra lA especializada.",
            icon: "/images/potential/currency-exchange.svg",
            bgColor: "#190034",
            textColor: "#ffffff",
            iconBg:"white"
        },
        {
            id: 2,
            title: "Escribe mejor, en todas partes",
            description: "Crea imágenes profesionales para tu marca a partir de simples descripciones de texto.",
            icon: "/images/potential/quill-pen.svg",
            bgColor: "#190034",
            textColor: "#ffffff",
            iconBg:"white"
        },
        {
            id: 3,
            title: "Acaba tu primer borrador 10 veces más rápido",
            description: "Genera posts cautivadores para Instagram, Facebook, WhatsApp y más plataformas",
            icon: "/images/potential/faster.svg",
            bgColor: "#190034",
            textColor: "#ffffff",
            iconBg:"white"
        },
        {
            id: 4,
            title: "Rompe la barrera del idioma",
            description: "Diseña correos efectivos que incrementen la tasa de apertura y conversión.",
            icon: "/images/potential/translation.svg",
            bgColor: "#190034",
            textColor: "#ffffff",
            iconBg:"white"
        },
        {
            id: 5,
            title: "Acaba con el bloqueo del escritor",
            description: "Optimiza textos para tu sitio web, landing pages y tiendas online.",
            icon: "/images/potential/img5.svg",
            bgColor: "#190034",
            textColor: "#ffffff",
            iconBg:"white"
        },
        {
            id: 6,
            title: "Construye un negocio impulsado por IA",
            description: "Convierte tus ideas en elementos visuales atractivos para cualquier plataforma digital.",
            icon: "/images/potential/increase.svg",
            bgColor: "#190034",
            textColor: "#ffffff",
            iconBg:"white"
        },
    ]
    return (

        <div className='text-center bg-[url("/images/potential/bg.svg")] bg-cover bg-center lg:py-[80px] py-[40px]'>
            <h3 className='lg:text-[38px] text-[28px] text-black font-madimi'>¿Cómo desbloqueará UpEdu tu potencial creativo?</h3>
            <hr className='block mt-[37px] mx-auto rounded-[20px] w-[99px] h-[10px] bg-[#FFBB32] border-none mb-[60px]' />
            <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-[32px] mt-[0px] lg:px-[230px] px-[30px]'>
                {CreativeCard.map((items, index) => (
                    <CardItem key={index} item={items} />
                ))}
            </div>
        </div>
    )
}

export default Potential