"use client"
import axios from 'axios'
import SalonCard from '../salonCardBarber/salonCard'
import styles from './salon.module.scss'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function SalonList() {
    const router = useRouter()
    const [barbershops, setBarbershops] = useState([]);
    const click1 = (id) => {
        localStorage.setItem("barberId",id)
        
        router.push(`/Barbershop`)
        axios.get(`http://localhost:3001/barbershop/${id}`)
        .then((res) => {
           localStorage.setItem("barberId",res.data.id)
        })
        .catch(() => {
            console.log('error');
            
        })
    }
    const click2 = () => {
        console.log('1');
        
    }
    const click3 = () => {
        console.log('1');
        
    }
    const click4 = () => {
        console.log('1');
        
    }
    const click5 = () => {
        console.log('1');
        
    }

    const click6 = () => {
        console.log('1');
        
    }

    useEffect(() => {
        const value = localStorage.getItem('token');
        if(value) {
            axios.get("http://localhost:3001/barbershop",{
            headers: {
                Authorization: `Bearer ${value}`
              }
        })
        .then((res) =>{
            setBarbershops(res.data)         
        })
        .catch(() => {
            console.log("error");
            
        })
        }
    },[])
  
 
    return (
        <>
            <div className={styles.salonList}>
                <div className={styles.container}>
                    {/* <SalonCard click={click1} title={'The Barber Shop'} imgUrl={'/salon1.svg'} description={'Vake, Paliashvili st 80, Tbilisi, Georgia'} location={'Vake, Paliashvili st 80, Tbilisi, Georgia'} rating={'4.8'}/>
                    <SalonCard click={click2} title={'The Barber Shop'} imgUrl={'/salon1.svg'} description={'Vake, Paliashvili st 80, Tbilisi, Georgia'} location={'Vake, Paliashvili st 80, Tbilisi, Georgia'} rating={'4.8'}/>
                    <SalonCard click={click3} title={'The Barber Shop'} imgUrl={'/salon1.svg'} description={'Vake, Paliashvili st 80, Tbilisi, Georgia'} location={'Vake, Paliashvili st 80, Tbilisi, Georgia'} rating={'4.8'}/>
                    <SalonCard click={click4} title={'The Barber Shop'} imgUrl={'/salon1.svg'} description={'Vake, Paliashvili st 80, Tbilisi, Georgia'} location={'Vake, Paliashvili st 80, Tbilisi, Georgia'} rating={'4.8'}/>
                    <SalonCard click={click5} title={'The Barber Shop'} imgUrl={'/salon1.svg'} description={'Vake, Paliashvili st 80, Tbilisi, Georgia'} location={'Vake, Paliashvili st 80, Tbilisi, Georgia'} rating={'4.8'}/>
                    <SalonCard click={click6} title={'The Barber Shop'} imgUrl={'/salon1.svg'} description={'Vake, Paliashvili st 80, Tbilisi, Georgia'} location={'Vake, Paliashvili st 80, Tbilisi, Georgia'} rating={'4.8'}/> */}
                  {barbershops.map((shop) => (
                    <SalonCard
                        key={shop.id}
                        click={() => click1(shop.id)}
                        title={shop.name}
                        imgUrl={shop.imgUrl}
                        description={shop.location}
                        location={shop.location}
                        rating={shop.rating?.toString()}
                    />
                ))}
                </div>
            </div>
        </>
    )
}




