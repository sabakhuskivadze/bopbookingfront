"use client"

import AboutWeb from '../components/aboutWeb/aboutWeb'
import Header2 from '../components/header2/header2'
import WhyBop from '../components/whybop/whybop'
import WorkBop from '../components/workbop/workbop'
import styles from './mainpage.module.scss'


export default function MainPage() {
    return(
        <>
        <div className={styles.Mainpage}>
            <Header2/>
            <AboutWeb/>
            <WorkBop/>
            <WhyBop/>
        </div>
        </>
    )
}