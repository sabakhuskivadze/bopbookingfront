"use client"
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.scss'
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function ReservationPage() {
    const [bookings, setBookings] = useState([]);
    
  const reservation = {
    shopName: 'Mafia Barbershop Tbilisi',
    time: '2025-07-25T15:30:00',
    service: 'Fade + Beard Trim',
  };

  const formattedTime = new Date(reservation.time).toLocaleString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  
  useEffect(() => {
    const value = localStorage.getItem('token');

    if (value) {
        axios.get("http://localhost:3001/user/me", {
            headers: {
                Authorization: `Bearer ${value}`
              }
        })
        .then((res) => {
            setBookings(res.data.book || []);
        })
        .catch(() => {
            console.log('error');
            
        })
    }
    console.log(value);
    
  },[])

  return (
    <main className={styles.container}>
      <h2>Your Reservation Is Confirmed ✅</h2>
      {bookings.map((booking) => (
  <div key={booking.id} className={styles.card}>
    <Image
      src={'/card1.svg'}
      alt="Barber"
      width={120}
      height={120}
      className={styles.avatar}
    />
    <div>
      <h3 className={styles.shop}>Barber ID: {booking.barberId}</h3>
      <p>
       
      </p>
      <p>
        <strong>Service ID:</strong> {booking.hairstyleId}
      </p>
    </div>
  </div>
))}

      <Link href="/dashboard" className={styles.button}>
        Go to My Bookings
      </Link>
    </main>
  );
}