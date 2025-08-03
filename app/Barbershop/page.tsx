"use client"
import styles from './barbershop.module.scss'
import Header from '../components/header/header'
import Items from '../components/items/items'
import Cards from '../components/rightcards/cards'
import SalonList from '../components/salonlist/salonlist'

import Image from 'next/image'
import BarbershopGroup from '../components/Barbershopgroup/barbershopGroup'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import { useState, useEffect } from 'react'
export default function Barbershops() {
    const router = useRouter()
    const click1 = (id) => {
     localStorage.setItem("selectBarberid",id)
        console.log(id);
        router.push("/bookingPage")
    }
    
    const barberid = localStorage.getItem('barberId')
    const [barbers, setBarbers] = useState(null)

    useEffect(() => {
        const value = localStorage.getItem('token');
        const barberid = localStorage.getItem('barberId');
        if(value) {
            axios.get(`http://localhost:3001/barbershop/${barberid}`,{
                headers: {
                    Authorization: `Bearer ${value}`
                  }
            })
                .then((res) => {
                    setBarbers(res.data); 
                })
                .catch((err) => {
                    console.error('Error fetching barbershop:', err);
                });
        }
        if (!barberid) return;
    
    }, []);
    return (
        <>
            <div className={styles.dashboard}>
                <div className={styles.container}>
                    <Header />
                    <Items />
                    <div className={styles.mainContainer}>
                        <div className={styles.cardContainer}>
                            {barbers && barbers.barber && barbers.barber.map((barberItem) => (
                                <BarbershopGroup
                                    key={barberItem.id}
                                    click={() => click1(barberItem.id)}
                                    imgUrl={barberItem.imgUrl}
                                    title={barberItem.name}
                                    location={barbers.location}
                                    name={barbers.name}
                                    description={barberItem.description}
                                    price={'$60.00'}
                                />
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}