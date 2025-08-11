"use client"
import { useState } from 'react';
import styles from './burgermenu.module.scss'
import Logo from '../../../public/burger-menu-svgrepo-com.svg'
import Image from 'next/image'

export default function BurgerMenu() {
    const [menu, setMenu] = useState<boolean>(false)

    const showmenu = () => {
        setMenu(!menu)
        console.log(menu);
    }

    const handleScroll = (y: number) => {
        if (window != undefined) {
            window.scrollTo({
                top: y,
                behavior: 'smooth',
            });
        }
    };

    return (
        <>
            <div onClick={() => showmenu()} className={styles.forclick}>
                <Image src={Logo} alt={'logo'} width={30} height={30} />
            </div>
            <div className={menu ? styles.menutrue : styles.menufalse}>
                    <h1>
                        <p className={styles.Text} onClick={() => handleScroll(0)}>მთავარი</p>
                        <p className={styles.Text} onClick={() => handleScroll(800)}>როგორ მუშაობს</p>
                        <p className={styles.Text} onClick={() => handleScroll(600)}>ბარბერშოპები</p>
                        <p className={styles.Text} onClick={() => handleScroll(900)}>რატომ ბოპი?</p>
                        <p className={styles.Text} onClick={() => handleScroll(1200)}>კონტაქტი</p>
                    </h1>
            </div>
        </>
    )
}