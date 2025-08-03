"use client"
import { useEffect, useState } from 'react'
import styles from './header.module.scss'
import Image from 'next/image'
import axios from 'axios'
import { MinusOutlined, PlusOutlined, QuestionOutlined } from '@ant-design/icons';
import { Avatar, Badge, Button, Space, Switch } from 'antd';
import { useRouter } from 'next/navigation';


export default function Header() {
  const router = useRouter();
    const [searchText, setSearchText] = useState('')
    const [searchResults, setSearchResults] = useState([])
    const handleInputChange = (e) => {
        setSearchText(e.target.value)
      }
    
      useEffect(() => {
        if (searchText.trim() === '') {
          setSearchResults([])
          return
        }
    
        const delayDebounceFn = setTimeout(() => {
          axios.get(`http://localhost:3001/barbershop/search/${encodeURIComponent(searchText)}`)
            .then(res => {
              setSearchResults(res.data)
            })
            .catch(() => {
              setSearchResults([])
            })
        }, 500)
    
        return () => clearTimeout(delayDebounceFn)
      }, [searchText, setSearchResults])
      const [count, setCount] = useState(0);
      const [show, setShow] = useState(true);
    
      const increase = () => {
        setCount(count + 1);
      };
    
      const decline = () => {
        let newCount = count - 1;
        if (newCount < 0) {
          newCount = 0;
        }
        setCount(newCount);
      };
    
      const random = () => {
        const newCount = Math.floor(Math.random() * 100);
        setCount(newCount);
      };
    
      const onChange = (checked: boolean) => {
        setShow(checked);
      };

    axios.get("http://localhost:3001/user/me")
    
    useEffect(() => {
      const slots = JSON.parse(localStorage.getItem("bookedSlots") || "[]");
      setCount(slots.length);
    }, []);

    const bookpage = () => {
      router.push('userbookpage')
    }
    return (
        <>
            <div className={styles.header}>
                <div className={styles.headerNavbar}>
                    <Image src="/headerimg.svg" alt="Group 3" width={150} height={100} />
                    <div className={styles.inputGroup}>
                        <Image
                            className={styles.iconSearch}
                            src="/searchicon.svg"
                            alt="search icon "
                            width={20}
                            height={20}
                        />
                        <input   value={searchText}
                            onChange={handleInputChange} className={styles.searchInp} type="text" placeholder='Search services, salons, or stylists...' />
                    </div>
                    <div className={styles.btnGroup}>
                        <div className={styles.notification}>
                        <Space direction="vertical">
      <Space size="large">
        <Badge count={count}>
        <Image onClick={bookpage} src="/Icon.svg" alt='notification' width={24} height={24} />
        </Badge>
     
      </Space>
    
    </Space>
                        </div>
                        <div className={styles.language}>
                            <Image src="/language.svg" alt='language' width={65} height={65} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}