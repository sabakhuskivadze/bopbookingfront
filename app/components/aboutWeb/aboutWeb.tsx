"use client"
import styles from './aboutweb.module.scss'
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function AboutWeb() {
    const router = useRouter();
    
    const register = () => {
        router.push('/register');
    }

    return(
        <>
        <div className={styles.about}>
        <div className={styles.aboutWeb}>
            <div className={styles.container}>
                <div className={styles.textContainer}>
                    <div className={styles.title}>
                    <h1 className={styles.textTitle}>ჯავშნი,ზოგავ დროს, <br />ირჩევ ბარბერს</h1>
                    </div>
                    <p className={styles.aboutTitle}>ნუ კარგავ დროს. ნუ იშლი ნერვებს</p>
                    <div className={styles.containerGroup}>
                        <div className={styles.activeUser}>
                            <div className={styles.user}>
                                <img src="https://caru.ge/assets/images/svg/person.svg" alt="" />
                                <p className={styles.activeUserTitle}>+20.000</p>
                            </div>
                            <p className={styles.descriptionActive} >აქტიური კლიენტი</p>
                        </div>
                        <div className={styles.rating}>
                            <div className={styles.rate}>
                                <img src="https://caru.ge/assets/images/svg/star-gold.svg" alt="" />
                               <p className={styles.rateTitle}> 4.8/5</p>
                            </div>
                            <p className={styles.descriptionActive}>Bop რეიტინგი</p>
                        </div>
                    </div>
                    <button onClick={register} className={styles.btn2}>შესვლა | რეგისტრაცია </button>
                </div>
            </div>
            <Image className={styles.imagesaboutbop} src="/icon1.svg" alt="web icon" width={569} height={272} />
        </div>
        </div>
        </>
    )
}