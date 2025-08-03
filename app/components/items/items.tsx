"use client"
import { useState, useEffect } from 'react'
import styles from './items.module.scss'
import Image from 'next/image'
import { Button, Drawer } from 'antd';

export default function Items() {
    const [location, setLocation] = useState<{ country: string; city: string } | null>(null)
    useEffect(() => {
      fetch('https://ipapi.co/json/')
        .then((res) => res.json())
        .then((data) => {
          setLocation({
            country: data.country_name,
            city: data.city
          })
        })
        .catch((err) => {
          console.error('Geo error:', err)
        })
    }, [])
    const [open, setOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    
    useEffect(() => {
      const handleResize = () => {
        setIsMobile(window.innerWidth <= 600);
      };
    
      handleResize();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }, []);
    

    const showDrawer = () => {
      setOpen(true);
    };
  
    const onClose = () => {
      setOpen(false);
    };
    return(
        <>
        <div className={styles.items}>
       <div className={styles.container}>
       <div className={styles.locate}>
       <Image src="/locate.svg" alt="location" width={24} height={24} />
        {location ? (
  <>
  
   <div className={styles.locateTitle}>
    <h3 className={styles.Title}>Location</h3>
   <p className={styles.location}>
      <strong>{location.city}, {location.country}</strong>
    </p>
   </div>
  </>
) : (
  <p>Detecting your location...</p>
)}


       </div>
            <div className={styles.navbar}>
 
      <Drawer
        title="Basic Drawer"
        closable={{ 'aria-label': 'Close Button' }}
        onClose={onClose}
        open={open}
      >
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
      </Drawer>
                <div className={styles.haircut}>
                {isMobile && (
  <Button type="primary" onClick={showDrawer}>
    Open
  </Button>
)}
                    <button className={styles.haircutBtn}>
                    <Image src="/haircut.svg" alt="hair styling" width={18} height={18} />
                    Hair styling
                    </button>
                    <button className={styles.nail}>
                    <Image src="/nail.svg" alt="hair styling" width={18} height={18} />
                    Nail Art
                    </button>
                    <button className={styles.beard}>
                    <Image src="/beardcut.svg" alt="hair styling" width={18} height={18} />
                    Beard Cut
                    </button>
                    <button className={styles.massage}>
                    <Image src="/masage.svg" alt="hair styling" width={18} height={18} />
                    Massage
                    </button>
                </div>
            </div>
       </div>
        </div>
        </>
    )
}