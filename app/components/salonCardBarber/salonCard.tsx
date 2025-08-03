"use client"
import styles from './salonCard.module.scss'
import Image from 'next/image'

interface Props {
    title:string
    imgUrl:string
    description:string
    location:string
    rating:string
    click: () => void
}
export default function SalonCard(props:Props) {
    return(
        <>
          <div onClick={props.click} className={styles.salonCard}>
                        <div className={styles.card}>
                            <Image className={styles.salonImg} src={props.imgUrl} alt="hair styling" width={284} height={180} />
                            <div className={styles.text}>
                                <h2 className={styles.titleBarbershops}>{props.title}</h2>
                                <div className={styles.location}>
                                    <Image src="/loc.svg" alt="hair styling" width={18} height={18} />
                                    <p className={styles.barbershopDesc}>{props.description}</p>
                                </div>
                                <div className={styles.rating}>
                                    <Image src="/star.svg" alt="hair styling" width={18} height={18} />
                                    <p>{props.rating}</p>
                                </div>
                            </div>
                        </div>
                    </div>
        </>
    )
}