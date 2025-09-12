"use client"
import Header from '../components/header/header'
import Items from '../components/items/items'
import Cards from '../components/rightcards/cards'
import SalonList from '../components/salonlist/salonlist'
import styles from './dashboard.module.scss'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import axios from 'axios'
import React from 'react';
import { Button, Modal } from 'antd';

export default function Dashboard() {
    const [allBarbershops, setAllBarbershops] = useState([]) 
    const [searchText, setSearchText] = useState('')
    const [searchResults, setSearchResults] = useState([])
    const [isAdmin, setIsAdmin] = useState(false)
    const [open, setOpen] = useState(false);
    const [confirmLoading, setConfirmLoading] = useState(false);
    const [modalText, setModalText] = useState('Content of the modal');
    const [enterName, setEnterName] = useState('')
    const [enterRating, setEnterRatomg] = useState('')
    const [enterDescription, setEnterDesc] = useState('')
    const [enterImgUrl, setEnterImgUrl] = useState('')
    const [enterLocation, setEnterLocation] = useState('')
    const [showBarberAdd, setShowbarberAdd] = useState(false)
    const showModal = () => {
        setOpen(true);
    };

    const change1 = (e) => {
        setEnterImgUrl(e.target.value)
    }


    const change2 = (e) => {
        setEnterName(e.target.value)
    }


    const change3 = (e) => {
        setEnterDesc(e.target.value)
    }


    const change4 = (e) => {
        setEnterLocation(e.target.value)
    }

    const change5 = (e) => {
        setEnterRatomg(e.target.value)
    }


    const handleOk = () => {
        setModalText('The modal will be closed after two seconds');
        setConfirmLoading(true);
        setTimeout(() => {
            setOpen(false);
            setConfirmLoading(false);
        }, 2000);
        const value = localStorage.getItem('token');
        const newBarbershop = {
            name:enterName,
            rating:enterRating,
            description:enterDescription,
            imgUrl:enterImgUrl,
            location:enterLocation,
        }
        axios.post("http://localhost:3001/barbershop",newBarbershop,{
            headers: {
                Authorization: `Bearer ${value}`
            }
        })
        .then((res) => {
            console.log(res.data);
            
        })
        .catch(() => {
            console.log('error');
            
        })
    };

    const handleCancel = () => {
        console.log('Clicked cancel button');
        setOpen(false);
    };

    useEffect(() => {
        const value = localStorage.getItem('token');

        if (value) {
            axios.get("http://localhost:3001/barbershop", {
                headers: {
                    Authorization: `Bearer ${value}`
                }
            })

                .then((res) => setAllBarbershops(res.data))
                .catch(() => console.log("error loading barbershops"))
        }
    }, [])

     useEffect(() => {
        const value = localStorage.getItem('token');

        if (value) {
             axios.get("http://localhost:3001/user/me", {
                headers: {
                    Authorization: `Bearer ${value}`
                }
            }).then((data) => {
                if (data.data.role == "admin") {
                    setShowbarberAdd(true)
                }
            })
    
        }
    }, [])

    useEffect(() => {
        const status = localStorage.getItem('status')
        if (status == "admin") {
            setIsAdmin(true)
        }

    }, [])


    return (
        <>
            <div className={styles.dashboard}>
                <div className={styles.container}>
                    <Header

                    />
                    <Items />
                    <div className={styles.mainContainer}>
                        <div className={styles.title}>
                            <h2 className={styles.salonsTitle}>Nearby Salons</h2>
                            <div className={styles.map}>
                                <Image src="/map.svg" alt="hair styling" width={18} height={18} />
                                <p className={styles.titleMap}>View on Map</p>
                                {isAdmin && (

                                    <>
                                    {showBarberAdd && (
                                            <Button className={styles.addBtn} onClick={showModal}>
                                            Add barbershop
                                        </Button>
                                    )}
                                        <Modal
                                            title="Title"
                                            open={open}
                                            onOk={handleOk}
                                            confirmLoading={confirmLoading}
                                            onCancel={handleCancel}
                                        >
                                          <div className={styles.containerInp}>
                                          <input onChange={change1} value={enterImgUrl} className={styles.inp} type="text" placeholder='Enter img url' />
                                          <input onChange={change2} value={enterName} className={styles.inp}  type="text" placeholder='Enter barbershop name' />
                                          <input onChange={change3} value={enterDescription} className={styles.inp}  type="text" placeholder='Enter description' />
                                          <input onChange={change4} value={enterLocation} className={styles.inp} type="text" placeholder='Enter location' />
<input onChange={change5} value={enterRating} className={styles.inp} type="text" placeholder='Enter barbershop rating' />

                                          </div>
                                        </Modal>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className={styles.cardContainer}>
                            <Cards />
                            <SalonList />
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}