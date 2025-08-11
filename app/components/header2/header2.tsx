"use client"
import styles from './header2.module.scss'
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import BurgerMenu from '../burgermenu/burgermenu';
export default function Header2() {
  const router = useRouter();
  const handleScroll = (y: number) => {
    if (window != undefined) {
      window.scrollTo({
        top: y,
        behavior: 'smooth',
      });
    }
  };
  const handleLoginClick = () => {
    router.push('/register');
  };
  return (
    <>

      <div className={styles.header}>
        
        <div className={styles.headerContainer}>

        <div className={styles.burgermenudiv}>
            <BurgerMenu />
          </div>
          <Image src="/headerimg.svg" alt="web icon" width={160} height={41} />
          <div className={styles.bigmenu}>
            <div className={styles.headerText}>
              <p className={styles.Text} onClick={() => handleScroll(0)}>მთავარი</p>
              <p className={styles.Text} onClick={() => handleScroll(800)}>როგორ მუშაობს</p>
              <p className={styles.Text} onClick={() => handleScroll(600)}>ბარბერშოპები</p>
              <p className={styles.Text} onClick={() => handleScroll(900)}>რატომ ბოპი?</p>
              <p className={styles.Text} onClick={() => handleScroll(1200)}>კონტაქტი</p>
            </div>
            <button className={styles.Btn1} onClick={handleLoginClick}>შესვლა</button>
          </div>
        </div>
      </div>
    </>
  )
}