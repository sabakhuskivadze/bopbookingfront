"use client"
import Card from '../card/card'
import styles from './workbop.module.scss'
import { Carousel } from 'antd';


const contentStyle: React.CSSProperties = {
    margin: 0,
  
    textAlign: 'center',
  };
export default function WorkBop(){
      const onChange = (currentSlide: number) => {
    console.log(currentSlide);
  };
    return(
        <>
       <div className={styles.workBop}>
       <h1>როგორ მუშაობს bop</h1>
        <div className={styles.cards}>
        <Card imgUrl={'/card1.svg'} title={'რეგისტრაცია'} step={'ნაბიჯი 1'} desc1={'გადიხარ რეგისტრაციას'} desc2={'ირჩევ შენთვის სასურველ ბარბერშოპს და ბარბერს'} desc3={'ირჩევ შენთვის სასურველ ბარბერს'}/>
        <Card imgUrl={'/card2.svg'} title={'ჯავშანი'} step={'ნაბიჯი 2'} desc1={'ირჩევ მოცემული სიიდან თქვენთვის სასურველ დროს'} desc2={'თუ თქვენთვის სასურველი ბარბერი და დროა, ადასტურებთ და იხდით'} />
        <Card imgUrl={'/card2.svg'} title={'დაჯავშნილი'} step={'ნაბიჯი 3'} desc1={'მიდიხარ არჩეულ ბარბერშოპში'} desc2={'ანახებ ჯავშანს და სარგებლობ ბარბერშოპით'} />
        </div>
    
       </div>
        </>
    )
}