
import React from 'react'
import Heading from '../Heading';
import LongCard from '../cards/LongCard';

const OurTrendy = () => {
    const plantdata = [
        {image:"/assets/plant1.png",title:"Calathea plant", description:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nisi aut ducimus pariatur expedita assumenda accusantium debitis enim fugiat eius deleniti", price:"599"},
        {image:"/assets/plant2.png",title:"Calathea plant", description:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nisi aut ducimus pariatur expedita assumenda accusantium debitis enim fugiat eius deleniti", price:"569"},
    ]
  return (
    <div className='w-screen px-20 mt-40'>
        <Heading title="Our Trendy Plants" 
        style={{
        backdropFilter: "blur(5px)",
        WebkitBackdropFilter: "blur(5px)",
        background: "rgba(255, 255, 255, 0.07)",
        border: "1px solid rgba(255, 255, 255, 0.18)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
        padding:10,
        borderRadius:15
      }}/>
      {
        plantdata.map((plant,index)=>{
            return <LongCard key={index} index={index} image={plant.image} title={plant.title} description={plant.description} price={plant.price}/>
        })
      }
       


    </div>
  )
}

export default OurTrendy
