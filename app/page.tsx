"use client"
import styles from "./page.module.css";
import Dashboard from "./dashboard/page";
import MainPage from "./mainPage/page";
import axios from "axios";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const value = localStorage.getItem('token');
    
    if (value) {
      axios.get('http://localhost:3001/user/me', {
        headers: {
          Authorization: `Bearer ${value}`
        }
      })
      .then(res => {
        console.log(res.data);
      })
      .catch(err => {
        console.error('Error:', err);
      });
    }
  }, []);
  return (
    <>
    <MainPage/>
    </>
  );
}
