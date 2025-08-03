"use client"
import Booking from '../components/Booking/booking'
import styles from './bookingPage.module.scss'

export default function BookingPage() {
    return(
        <>
        <Booking imgUrl={'/salon1.svg'} title={'Hair by Caprice'} location={'asdasdasdasadas'} price={'$60.00'}/>
        </>
    )
}