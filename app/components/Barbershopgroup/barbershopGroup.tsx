"use client"
import styles from './barbershopGroup.module.scss'
import Image from 'next/image'
import React, { useEffect, useState } from 'react';
import { Button, Drawer } from 'antd';
import axios from 'axios';

interface Props {
    imgUrl: string
    title: string
    location: string
    name: string
    description: string
    price: string
    click?:() => void
}

export default function BarbershopGroup(props: Props) {
  
    return (
        <>
            <div className={styles.BarbershopGroup}>
                <div className={styles.container}>
                    <div className={styles.list}>
                      <div className={styles.listContainer}>
                      <Image className={styles.salonImg} src={'/salon1.svg'} alt="hair styling" width={284} height={180} />
                        <div className={styles.text}>
                            <div className={styles.text1}>
                                <h2 className={styles.title}>{props.title}</h2>
                                <p className={styles.location}>{props.location}</p>
                            </div>
                            <div className={styles.line}></div>
                            <div className={styles.booking}>
                                <div className={styles.bookingText}>
                                    <h3 className={styles.nameCard}>{props.name}</h3>
                                    <p className={styles.description}>{props.description}</p>
                                </div>
                                <div className={styles.book}>
                                    <p className={styles.price}>{props.price}</p>
                                    <button onClick={props.click} className={styles.btn1}>Book</button>
                                </div>
                            </div>
                        </div>
                      </div>
                    </div>
                </div>
            </div>
        </>
    )
}