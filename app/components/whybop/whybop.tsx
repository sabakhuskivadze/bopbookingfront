"use client"
import styles from './whybop.module.scss'

export default function WhyBop() {
    return(
        <>
        <div className={styles.whybop}>
            <div className={styles.container}>
                <div className={styles.textContainer}>
                    <h1 className={styles.whyBopTitle}>რატო bop</h1>
                    <p className={styles.description}>BOP არის ინოვაციური ჯავშნის აპლიკაცია, შექმნილი სპეციალურად ბარბერშოპებისთვის. ის გეხმარება მარტივად მოძებნო საუკეთესო ბარბერშოპი, აირჩიო შენთვის სასურველი ბარბერი, მოარგო დრო საკუთარ გრაფიკს და ყველაფერი დაჯავშნო რამდენიმე წამში. BOP-ის მთავარი მიზანი შენი დროის დაზოგვაა — აღარ გიწევს რიგში დგომა ან ზარებზე პასუხის მოლოდინი. ერთი აპლიკაცია, მარტივი პროცესი და კომფორტული მომსახურება.</p>
                    <button className={styles.btn4}>დაჯავშნე ბარბერშოპი</button>
                </div>
                <div className={styles.card}>
                       <div className={styles.cardContainer}>
                       <div className={styles.selectBarber}>
                            <h2 className={styles.selectBarberTitle}>არჩეული ბარბერშოპი:</h2>
                            <p className={styles.selectBarberDesc} >შეგიძლია აირჩიო შენი რჩეული ბარბერი კომფორტულად მარტივად და სწრაფად, bop-ი გეხმარება მარტივად მოძებნო საუკეთესო ბარბერშოპი</p>
                        </div>
                        <div className={styles.bookBarber}>
                            <h2  className={styles.bookBarberTitle}>მორგებული გრაფიკი:</h2>
                            <p className={styles.bookBarberDesc}>შეგიძლია მოარგო დრო საკუთარ გრაფიკს და ყველაფერი დაჯავშნო რამდენიმე წამში BOP-ის მთავარი მიზანი შენი დროის დაზოგვაა — აღარ გიწევს რიგში დგომა ან ზარებზე პასუხის მოლოდინი და ასე შემდეგ</p>
                        </div>
                       </div>
                </div>
            </div>
        </div>
        </>
    )
}