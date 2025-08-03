"use client"
import { useEffect, useState } from 'react'
import styles from './popularbarbershop.module.scss'
import axios from 'axios'

export default function PopularBarbershop() {
    return(
        <>
        <div className={styles.popularbarbershop}>
            <div className={styles.container}>
                <div className={styles.text}>
                      <p>პოპულარილი ბარბერშოპები</p>
                      <h2>ყველაზე მოთხოვნადი ბარბერშოპები</h2>
                </div>
                <div className={styles.barbershopContainer}>
                    <div className={styles.card1}>
                       
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}