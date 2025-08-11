"use client"
import { useState } from 'react';
import styles from './page.module.scss'
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { Button, message, Space } from 'antd';

export default function Register() {
    const router = useRouter();
    const [emaiText, setEmailText] = useState('')
    const [name, setTextName] = useState('')
    const [phoneNumber, setPhoneNumber] = useState('')
    const [pass, setPassword] = useState('')
    const [confirmPass, setConfirmPass] = useState('')
    const [messageApi, contextHolder] = message.useMessage();

    const click1 = () => {
        router.push('/login');
    }

    const mainpage1 = () => {
        router.push("/")
    }
    const email = (e) => {
        setEmailText(e.target.value)
    }
    const phonenumber = (e) => {
        setPhoneNumber(e.target.value)
    }
    const textName = (e) => {
        setTextName(e.target.value)
    }
    const password = (e) => {
        setPassword(e.target.value)
    }
    const confirmPassword = (e) => {
        setConfirmPass(e.target.value)
    }

    const register1 = () => {


        const users = {
            email: emaiText,
            name: name,
            phoneNumber: phoneNumber,
            password: pass,
            confirmPassword: confirmPass
        }

        axios.post("http://localhost:3001/user/", users)
            .then((res) => {
                console.log(res.data);
                messageApi.open({
                    type: 'success',
                    content: 'წარმატებით გაიარეთ რეგისტრაცია',
                });
            })
            .catch(() => {
                console.log('error');
                messageApi.open({
                    type: 'error',
                    content: 'რეგისტრაცია არასწორია',
                });
            })
    }

    return (
        <>
            {contextHolder}
            <div className={styles.header}>
                <div className={styles.headerContainer}>
                    <div onClick={mainpage1} className={styles.imagediv}>
                        <Image src="/headerimg.svg" alt="web icon" width={160} height={41} />
                    </div>
                    <button onClick={mainpage1} className={styles.Btn1}>მთავარი</button>
                </div>
            </div>
            <div className={styles.wrapper}>
                <div className={styles.register}>
                    <div className={styles.container}>
                        <h1 className={styles.text}>Register</h1>
                        <input value={emaiText} onChange={email} className={styles.containerInp} type="text" placeholder='Enter your email' />
                        <input value={name} onChange={textName} className={styles.containerInp} type="text" placeholder='Enter your name' />
                        <input value={phoneNumber} onChange={phonenumber} className={styles.containerInp} type="text" placeholder='Enter your phoneNumber' />
                        <input value={pass} onChange={password} className={styles.containerInp} type="text" placeholder='Enter your password' />
                        <input value={confirmPass} onChange={confirmPassword} className={styles.containerInp} type="text" placeholder='Enter your Confirm Password' />
                        <button onClick={register1} className={styles.RegisterBtn}>რეგისტრაცია</button>
                        <p onClick={click1} className={styles.alreadyHaveAccount}>მაქ უკვე ექაუთი!</p>
                    </div>
                </div>
            </div>

        </>
    )
}