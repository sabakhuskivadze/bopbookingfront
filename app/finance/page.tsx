'use client'
import BurgerMenu from '../components/burgermenu/burgermenu';
import Header2 from '../components/header2/header2'
import styles from './page.module.scss'
import Image from 'next/image';

export default function Finance() {
    return(
        <>
        <Header2/>
        <div className={styles.finance}>
            <div className={styles.containerFinance}>
                <div className={styles.financePayment}>
                    <div className={styles.total}>
                        <div className={styles.bankCard}>
                            <h1 className={styles.balanceCard}>$39 000.00</h1>
                            <Image src="/bankCard.svg" alt="mastercard bank card" width={30} height={18} />
                        </div>
                        <div className={styles.cardNumber}>
                            <div className={styles.cardNumber1}>7777</div>
                            <div className={styles.cardNumber1}>9797</div>
                            <div className={styles.cardNumber1}>9999</div>
                            <div className={styles.cardNumber1}>7899</div>
                        </div>
                        <div className={styles.cardInfo}>
                            <div className={styles.cardUsername}>
                                <p className={styles.card1}>Card Holder</p>
                                <p className={styles.card2}>Vigac Vigacaaaa</p>
                            </div>
                            <div className={styles.cardDate}>
                                <p className={styles.card1}>Expires</p>
                                <p className={styles.card2}>03/28</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}