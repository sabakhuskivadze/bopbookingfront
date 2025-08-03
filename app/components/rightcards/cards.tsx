"use client";
import styles from './card.module.scss';
import { Slider } from 'antd';
import React, { useState } from 'react';
import { Rate } from 'antd';
export default function Cards() {
    const [value, setValue] = React.useState<number[]>([0, 200]);
    const [checked, setChecked] = useState(false);
    const [checked1, setChecked1] = useState(false);
    return (
        <>
           <div className={styles.rightCard}>
           <div className={styles.card}>
                <div className={styles.container}>
                    <div className={styles.priceCard}>
                        <h2 className={styles.title}>Price Range</h2>
                        <div className={styles.slideContainer}>
                            <div className={styles.priceText}>
                                <p className={styles.gel1}>₾{value[0]} </p>
                                <p className={styles.gel2}>₾{value[1]}</p>
                            </div>
                            <Slider
                                range
                                min={0}
                                max={200}
                                value={value}
                                onChange={(val: number[]) => {
                                    console.log("Selected price range:", `₾${val}`);
                                    setValue(val);
                                }}
                                trackStyle={[{ backgroundColor: '#1890ff' }]}
                                tooltip={{ open: false }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.cardRating}>
                <div className={styles.containerRating}>
                    <div className={styles.rating}>
                        <h2 className={styles.ratingTitle}>Ratings</h2>
                        <div className={styles.ratingGroup}>
                            <div className={styles.rate1}>
                                <div
                                    className={`${styles.box} ${checked ? styles.checked : ""}`}
                                    onClick={() => setChecked(!checked)}
                                >
                                    {checked && <span className={styles.checkmark}>✓</span>}
                                </div>
                                <Rate />

                            </div>
                            <div className={styles.rate2}>
                                <div
                                    className={`${styles.box} ${checked1 ? styles.checked : ""}`}
                                    onClick={() => setChecked1(!checked1)}
                                >
                                    {checked1 && <span className={styles.checkmark}>✓</span>}
                                </div>
                                <Rate allowHalf defaultValue={2.5} />

                            </div>

                        </div>
                    </div>
                </div>
            </div>
           </div>
        </>
    );
}
