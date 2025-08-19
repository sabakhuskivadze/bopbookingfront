"use client"
import styles from './card.module.scss'
import Image from 'next/image';


interface Props{
    imgUrl:string
    title:string
    step:string
    desc1:string
    desc2?:string
    desc3?:string
}

export default function Card(props:Props) {
    return(
        <>
        <div className={styles.card}>
            <div className={styles.container}>
                <div className={styles.cardContainer}>
                <Image className={styles.images} src={props.imgUrl} alt="web icon" width={456} height={487} />
                <div className={styles.cardTextGroup}>
                    <div className={styles.text}>
                        <h2 className={styles.title}>{props.title}</h2>
                        <p className={styles.step}>{props.step}</p>
                    </div>
                    <div className={styles.list}>
                       <div className={styles.list1}>
                        <div className={styles.line}></div>
                       <p className={styles.desc}>{props.desc1}</p>
                       </div>
                       <div className={styles.list2}>
                       <div className={styles.line}></div>
                       <p className={styles.desc}>{props.desc2}</p>
                       </div>
                    </div>
                </div>
                </div>
            </div>
        </div>
        </>
    )
}