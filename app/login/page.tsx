"use client"
import axios from 'axios';
import styles from './page.module.scss'
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button, message, Space } from 'antd';
import BurgerMenu from '../components/burgermenu/burgermenu';
export default function Login() {
    const [email, setEmail] = useState('')
    const [pass, setLoginPass] = useState('')
    const [messageApi, contextHolder] = message.useMessage();
    const router = useRouter();
    const click2 = () => {
        router.push('/register');
    }
    const mainpage = () => {
        router.push("/")
    }

    const enterEmail = (e) => {
        setEmail(e.target.value)
    }

    const loginpass = (e) => {
        setLoginPass(e.target.value)
    }




    const login = () => {

        const loginUser = {
            email: email,
            password: pass
        }

        axios.post("http://localhost:3001/auth/login", loginUser)
            .then((res) => {
                console.log(res.data);
                window.location.href = 'http://localhost:3000/dashboard';

                localStorage.setItem("token", res.data.jwtToken)
                messageApi.open({
                    type: 'success',
                    content: 'This is a success message',
                });
            })
            .catch(() => {
                console.log('error');
                messageApi.open({
                    type: 'error',
                    content: 'This is an error message',
                });

            })
    }

    return (
        <>
            <div className={styles.header}>
                <div className={styles.headerContainer}>
                    <div onClick={mainpage} className={styles.imagediv}>
                        <Image src="/headerimg.svg" alt="web icon" width={160} height={41} />
                    </div>
                    <button onClick={mainpage} className={styles.Btn1}>მთავარი</button>
                </div>
            </div>
            <div className={styles.wrapper}>
                <div className={styles.login}>
                    <div className={styles.loginContainer}>
                        <div className={styles.container}>
                        <h1 className={styles.text}>Bop booking</h1>
                            <input value={email} onChange={enterEmail} className={styles.containerInp} type="text" placeholder='Enter your email or phoneNumber' />
                            <input value={pass} onChange={loginpass} className={styles.containerInp} type="password" placeholder='Enter your password' />
                            <button onClick={login} className={styles.RegisterBtn}>შესვლა</button>
                            <p onClick={click2} className={styles.alreadyHaveAccount}>არ მაქ ჯერ ექაუნთი!</p>
                        </div>
                    </div>
                </div>
            </div>


        </>
    )
}