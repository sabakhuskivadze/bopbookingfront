'use client'
import styles from './booking.module.scss'
import Image from 'next/image'
import React, { useState, useEffect } from 'react';
import { Modal } from 'antd';
import type { DatePickerProps } from 'antd';
import { DatePicker } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import 'dayjs/locale/ka';
import { Button, message, Space } from 'antd';
import axios from 'axios';
import { useRouter } from 'next/navigation';
interface Props {
    imgUrl: string
    title: string
    location: string
    price: string
}

dayjs.locale('ka');
export default function Booking(props: Props) {
    const [messageApi, contextHolder] = message.useMessage();
    const [isPrivilegedUser, setIsPrivilegedUser] = useState(false);
    const [today, setToday] = useState({ date: '', day: '' });
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);
    const [bookedSlots, setBookedSlots] = useState<Dayjs[]>([]);
    const [isBookedSuccessfully, setIsBookedSuccessfully] = useState(false);
    const [open, setOpen] = useState(false);
    const [confirmLoading, setConfirmLoading] = useState(false);
    const [modalText, setModalText] = useState('Content of the modal');
    const [selectDate1, setSelectDate1] = useState<Dayjs | null>(null)
    const [hairstyles, setHairstyles] = useState<{ name: string; price: string; id:number }[]>([]);
    const [hairstyleId, setHairstyleId] = useState<number>()
    const [showBtnMeeting, setShowBtnMeeting] = useState(false)
    const router = useRouter();


     useEffect(() => {
            const value = localStorage.getItem('token');
    
            if (value) {
                 axios.get("http://localhost:3001/user/me", {
                    headers: {
                        Authorization: `Bearer ${value}`
                    }
                }).then((data) => {
                    if (data.data.role == "admin") {
                        setShowBtnMeeting(true)
                    }
                })
        
            }
        }, [])

    const showModal1 = () => {
        setOpen(true);
    };

    const handleOk1 = () => {
        setModalText('The modal will be closed after two seconds');
        setConfirmLoading(true);
        setTimeout(() => {
            setOpen(false);
            setConfirmLoading(false);
        }, 2000);
    };

    const handleCancel1 = () => {
        console.log('Clicked cancel button');
        setOpen(false);
    };

    useEffect(() => {
        const storedSlots = localStorage.getItem('bookedSlots');
        if (storedSlots) {
            const parsed = JSON.parse(storedSlots).map((ts: string) => dayjs(ts));
            setBookedSlots(parsed);
        }
    }, []);

    const [staticBookedSlots, setStaticBookedSlots] = useState<{ date: string, time: string }[]>([]);


    useEffect(() => {
        const value = localStorage.getItem('token');
        axios.get(`http://localhost:3001/barber/${Number(localStorage.getItem("selectBarberid"))}`, {
            headers: {
                Authorization: `Bearer ${value}`
            }
        })
            .then((res) => {
                const formattedSlots = res.data.clients.map((client: any) => {
                    const d = dayjs(client.date);
                    return {
                        date: d.format('YYYY-MM-DD'),
                        time: d.format('HH:mm')
                    };
                });
             

                const hairstyleList = res.data.hairstyle.map((item: any) => ({
                    name: item.name,
                    price: item.price,
                    id:item.id
                  }));
            
                  setHairstyles(hairstyleList);
                console.log(formattedSlots);
                setStaticBookedSlots(formattedSlots)
            })
            .catch(() => {
                console.log('error');

            })
    }, [])

    const parsedStaticSlots = staticBookedSlots.map(slot =>
        dayjs(`${slot.date} ${slot.time}`, 'YYYY-MM-DD HH:mm')
    );

    const allBookedSlots = [...bookedSlots, ...parsedStaticSlots];
    const disabledTime = (current: Dayjs | null) => {
        if (!current) return {};

        const disabledTimes: string[] = [];

        allBookedSlots.forEach(slot => {
            for (let i = 0; i <= 40; i += 5) {
                disabledTimes.push(slot.add(i, 'minute').format('YYYY-MM-DD HH:mm'));
            }
        });

        return {
            disabledHours: () => {
                const currentDate = current.format('YYYY-MM-DD');
                const hoursToDisable = new Set<number>();
                disabledTimes.forEach(time => {
                    const [date, hm] = time.split(' ');
                    if (date === currentDate) {
                        const hour = parseInt(hm.split(':')[0], 10);
                        hoursToDisable.add(hour);
                    }
                });
                return Array.from({ length: 24 }, (_, i) => i).filter(h => hoursToDisable.has(h));
            },
            disabledMinutes: (selectedHour: number) => {
                const currentDate = current.format('YYYY-MM-DD');
                const minutesToDisable = new Set<number>();
                disabledTimes.forEach(time => {
                    const [date, hm] = time.split(' ');
                    const [h, m] = hm.split(':').map(Number);
                    if (date === currentDate && h === selectedHour) {
                        minutesToDisable.add(m);
                    }
                });
                return Array.from({ length: 60 }, (_, i) => i).filter(m => minutesToDisable.has(m));
            }
        };
    };


    useEffect(() => {
        const status = localStorage.getItem('status');
        if (status === 'admin' || status === 'moderator') {
            setIsPrivilegedUser(true);
        }
    }, []);

    // const onChange: DatePickerProps['onChange'] = (date) => {
    //     if (date) {
    //         setSelectedDate(date);
    //         setSelectDate1(date)
    //         console.log("არჩეული დროა:", date.format('dddd, D MMMM, YYYY - HH:mm'));
    //     }
    // };

    // console.log(selectDate1);



    const onChange: DatePickerProps['onChange'] = (date) => {
        if (date) {
            setSelectedDate(date);
            setSelectDate1(date);

            const isoDate = date.toISOString().split('.')[0] + 'Z';
            console.log(`"date": "${isoDate}"`);
        }
    };


    const showModal = (id:number) => {
        console.log(id);
        setIsModalOpen(true);
        setHairstyleId(id)
    };

    // const handleOk = () => {
    //     if (selectedDate) {
    //         console.log("Booking time:", selectedDate.format('dddd, D MMMM, YYYY - HH:mm'));
    //         messageApi.open({
    //             type: 'success',
    //             content: `თქვენ წარმატებით დაჯავშნეთ შეხვედრა დრო: ${selectedDate?.format('dddd, D MMMM, YYYY - HH:mm')}`

    //         });
    //     } else {
    //         messageApi.open({
    //             type: 'error',
    //             content: 'This is an error message',
    //         });
    //     }
    //     setIsModalOpen(false);
    // };

    const handleOk = () => {
        if (selectedDate) {
            const newSlot = selectedDate;
            const updatedSlots = [...bookedSlots, newSlot];

            // localStorage-ში შენახვა
          

            // სტეიტშიც ჩავწეროთ
            setBookedSlots(updatedSlots);
            setIsBookedSuccessfully(true);
            const value = localStorage.getItem('token');
            const barberid = localStorage.getItem('barberId');
            if (value) {
                axios.post(
                    `http://localhost:3001/booking/`,
                    {

                        date: selectedDate.toISOString().split('.')[0] + 'Z',
                        barberId: Number(localStorage.getItem("selectBarberid")),
                        hairstyleId:hairstyleId
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${value}`
                        }
                    }
                )
                    .then((res) => {
                        console.log(res.data);
                        messageApi.open({
                            type: 'success',
                            content: `თქვენ წარმატებით დაჯავშნეთ შეხვედრა დრო: ${selectedDate?.format('dddd, D MMMM, YYYY - HH:mm')}`
                        });
                        localStorage.setItem(
                            'bookedSlots',
                            JSON.stringify(updatedSlots.map(slot => slot.toISOString()))
                        );
                        setTimeout(() => {
                            router.push("dashboard");
                          }, 2000);
                    })
                    .catch((err) => {
                        messageApi.open({
                            type: 'error',
                            content: 'გთხოვთ აირჩიოთ დრო.'
                        });
                    });
            }
        } else {
            messageApi.open({
                type: 'error',
                content: 'გთხოვთ აირჩიოთ დრო.'
            });
        }
        setIsModalOpen(false);


    };

    const disabledTime1 = (current: Dayjs | null) => {
        if (!current) return {};

        const disabledTimes: string[] = [];

        bookedSlots.forEach(slot => {
            for (let i = 0; i <= 40; i += 5) {
                disabledTimes.push(slot.add(i, 'minute').format('YYYY-MM-DD HH:mm'));
            }
        });

        return {
            disabledHours: () => {
                const currentDate = current.format('YYYY-MM-DD');
                const hoursToDisable = new Set<number>();
                disabledTimes.forEach(time => {
                    const [date, hm] = time.split(' ');
                    if (date === currentDate) {
                        const hour = parseInt(hm.split(':')[0], 10);
                        hoursToDisable.add(hour);
                    }
                });
                return Array.from({ length: 24 }, (_, i) => i).filter(h => hoursToDisable.has(h));
            },
            disabledMinutes: (selectedHour: number) => {
                const currentDate = current.format('YYYY-MM-DD');
                const minutesToDisable = new Set<number>();
                disabledTimes.forEach(time => {
                    const [date, hm] = time.split(' ');
                    const [h, m] = hm.split(':').map(Number);
                    if (date === currentDate && h === selectedHour) {
                        minutesToDisable.add(m);
                    }
                });
                return Array.from({ length: 60 }, (_, i) => i).filter(m => minutesToDisable.has(m));
            }
        };
    };


    const handleCancel = () => {
        setIsModalOpen(false);
    };

    useEffect(() => {
        const now = new Date();

        const days = ['კვირა', 'ორშაბათი', 'სამშაბათი', 'ოთხშაბათი', 'ხუთშაბათი', 'პარასკევი', 'შაბათი'];
        const months = [
            'იანვარი', 'თებერვალი', 'მარტი', 'აპრილი', 'მაისი', 'ივნისი',
            'ივლისი', 'აგვისტო', 'სექტემბერი', 'ოქტომბერი', 'ნოემბერი', 'დეკემბერი',
        ];

        const day = days[now.getDay()];
        const date = `${now.getDate()} ${months[now.getMonth()]}`;

        setToday({ date, day });
    }, []);
    const disablePastDates = (current: Dayjs) => {
        return current && current < dayjs().startOf('day');
    };

    useEffect(() => {
        const storedSlots = localStorage.getItem('bookedSlots');
        if (storedSlots) {
            const parsed = JSON.parse(storedSlots).map((ts: string) => dayjs(ts));
            setBookedSlots(parsed);
        }
    }, []);
    const isSlotBookedByUser = () => {
        return bookedSlots.length > 0;
    };
    localStorage.setItem('bookingSuccess', 'true');
    useEffect(() => {
        const storedSlots = localStorage.getItem('bookedSlots');
        if (storedSlots) {
            const parsed = JSON.parse(storedSlots).map((ts: string) => dayjs(ts));
            setBookedSlots(parsed);
        }

        const success = localStorage.getItem('bookingSuccess');
        if (success === 'true') {
            setIsBookedSuccessfully(true);
        }
    }, []);



    return (
        <>
            {contextHolder}
            <div className={styles.booking}>
                <div className={styles.bookingHeader}>
                    <div className={styles.Header}>
                        <div className={styles.HeaderGroup}>
                            {/* <Image
                            className={styles.salonImg}
                            src={props.imgUrl}
                            alt="hair styling"
                            width={48}
                            height={48}
                        /> */}
                            <img className={styles.headerImg} src="https://d2zdpiztbgorvt.cloudfront.net/region1/us/852265/logo/1468caede1df4c60b42a4f82708494-hair-by-caprice-logo-b003dfacb9ea43c0a0ce59c3f9afd9-booksy.jpeg?size=150x150" alt="" />
                            <div className={styles.text}>
                                <h2 className={styles.bookingHeaderTitle}>{props.title}</h2>
                                <p className={styles.location}>{props.location}</p>
                            </div>
                        </div>
                        {/* <button  className={styles.btn2}>Book now</button> */}
                        <Button
                            className={styles.btn2}
                            onClick={() => showModal(item.id)}
                            disabled={today.day === 'შაბათი' || today.day === 'ოთხშაბათი'}
                        >
                            Book
                        </Button>
                    </div>
                </div>
                <div className={styles.containerCard}>
                    <div className={styles.card}>
                        <Image
                            className={styles.salonImg}
                            src={props.imgUrl}
                            alt="hair styling"
                            width={684}
                            height={456}
                        />
                        <div className={styles.cardInfo}>
                            <div style={{ width: '330px', height: '180px' }}>
                                <iframe
                                    width="286"
                                    height="180"
                                    frameBorder="0"
                                    style={{ border: 0 }}
                                    loading="lazy"
                                    allowFullScreen
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d23808.199581610573!2d44.860656!3d41.7130212!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x404413f0acba9d57%3A0xa5f2674518d4b6fa!2z4YOQ4YOg4YOY4YOg4YOX4YOd4YOY4YOh4YOV4YOd4YOY4YOh!5e0!3m2!1sen!2sge!4v1718200000000!5m2!1sen!2sge"
                                ></iframe>
                            </div>
                            <div className={styles.info}>
                                <div className={styles.Infotext}>
                                    <p className={styles.about}>ABOUT US</p>
                                    <p className={styles.description}>Hairstylist for men, women and children. Specializing in custom cuts, color and smoothing treatments.</p>
                                    <p className={styles.contactTitle}>Contact &amp; Business hours</p>
                                    <div className={styles.contactInfo}>
                                        <div className={styles.line}></div>
                                        <div className={styles.phoneNumber}>
                                            <div className={styles.number}>
                                                <svg className={styles.phoneNumberImg} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.15 0a3.013 3.013 0 0 1 3.008 2.836l.005.177v17.974a3.013 3.013 0 0 1-2.835 3.008L16.15 24H7.013a3.013 3.013 0 0 1-3.008-2.836L4 20.987V3.013A3.013 3.013 0 0 1 6.836.005L7.013 0h9.138zm0 1.506H7.014c-.786 0-1.431.602-1.5 1.37l-.007.137v17.974c0 .786.602 1.431 1.37 1.5l.137.007h9.138c.785 0 1.43-.602 1.5-1.37l.006-.137V3.013c0-.786-.602-1.431-1.37-1.5l-.136-.007zM11.583 19.28a1.155 1.155 0 1 1 0 2.31 1.155 1.155 0 0 1 0-2.31zm1.205-16.87a.753.753 0 0 1 .102 1.5l-.102.006h-2.41a.753.753 0 0 1-.103-1.5l.103-.006h2.41z"></path></svg>
                                                <p>5143432423432</p>
                                            </div>
                                            <a href="tel:"> <button className={styles.btnCall}>Call</button></a>
                                        </div>
                                        <div className={styles.line}></div>
                                    </div>
                                    <div className={styles.workDays}>
                                        <div className={styles.days}>
                                            <p className={styles.daysTitle}>ორშაბათი</p>
                                            <p>11:00 AM - 07:30 PM</p>
                                        </div>
                                        <div className={styles.days}>
                                            <p className={styles.daysTitle}>სამშაბათი</p>
                                            <p>11:00 AM - 07:30 PM</p>
                                        </div>
                                        <div className={styles.days}>
                                            <p className={styles.daysTitle}>ოთხშაბათი</p>
                                            <p>11:00 AM - 07:30 PM</p>
                                        </div>
                                        <div className={styles.days}>
                                            <p className={styles.daysTitle}>ხუთშაბათი</p>
                                            <p>11:00 AM - 07:30 PM</p>
                                        </div>
                                        <div className={styles.days}>
                                            <p className={styles.daysTitle}>პარასკევი</p>
                                            <p>11:00 AM - 07:30 PM</p>
                                        </div>
                                        <div className={styles.days}>
                                            <p className={styles.daysTitle}>შაბათი</p>
                                            <p>Closed</p>
                                        </div>
                                        <div className={styles.days}>
                                            <p className={styles.daysTitle}>კვირა</p>
                                            <p>Closed</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={styles.services}>
                    <div className={styles.containerService}>
                        <div className={styles.titleTextContainer}>
                            <h1 className={styles.serviceName}>Hair by Caprice</h1>
                            {isPrivilegedUser && (
                                <div className={styles.adminPanel}>
                                  {showBtnMeeting && (
                                    <>
                                      <Image
                                        className={styles.salonImg1}
                                        src={"/Vector.svg"}
                                        alt="hair styling"
                                        width={20}
                                        height={20}
                                    />

                                    <Button className={styles.AddBtn} onClick={showModal1}>
                                        Add meeting
                                    </Button>
                                    </>
                                  )}
                                    <Modal
                                        title="Title"
                                        open={open}
                                        onOk={handleOk1}
                                        confirmLoading={confirmLoading}
                                        onCancel={handleCancel1}
                                    >
                                        <Space direction="vertical">
                                            <DatePicker
                                                showTime={{ format: 'HH:mm' }}
                                                format="dddd, D MMMM, YYYY - HH:mm"
                                                onChange={onChange}
                                                disabledDate={disablePastDates}
                                                disabledTime={disabledTime}
                                            />

                                        </Space>
                                    </Modal>
                                </div>
                            )}
                        </div>
                        <div className={styles.serviceContainerGroup}>
                            <div className={styles.serviceSearch}>
                                <h2 className={styles.serviceTitle}>Services</h2>
                                <input className={styles.serviceInput} type="text" placeholder='Search for service' />
                            </div>
                          <div className={styles.containerListService}>
                            {hairstyles.map((item,index) => 
                              <div key={index} className={styles.listService} >
                              <div className={styles.line}></div>
                              <div  className={styles.textServiceGroup}>
                              <div className={styles.textService}>
                                  <h3 className={styles.serviceStyle}>{item.name}</h3>
                                  <p className={styles.serviceStyleDescription}>Shampoo, cut and blow dry are included</p>
                              </div>
                              <div className={styles.priceGroup}>
                                  <p>${item.price}</p>
                                  <Button
                                      className={styles.btnPrice1}
                                      onClick={() => showModal(item.id)}
                                  >
                                      Book
                                  </Button>
                                  {/* 
                              <Modal
                                  title="Book"
                                  closable={{ 'aria-label': 'Custom Close Button' }}
                                  open={isModalOpen}
                                  onOk={handleOk}
                                  onCancel={handleCancel}
                              >
                                  <h2>Select your free time and book</h2>
                                  <main style={{ textAlign: 'left', }}>
                                      <p> {today.date}, {today.day}</p>
                                  </main>
                                  <Space direction="vertical">
                                      <DatePicker onChange={onChange} />
                                  </Space>

                              </Modal> */}
                                  <Modal
                                      title="Book"
                                      closable={{ 'aria-label': 'Custom Close Button' }}
                                      open={isModalOpen}
                                      onOk={handleOk}
                                      onCancel={handleCancel}
                                  >
                                      <h2>Select your free time and book</h2>
                                      <main style={{ textAlign: 'left' }}>
                                          <p>{today.date}, {today.day}</p>
                                      </main>
                                      <Space direction="vertical">
                                          <DatePicker
                                              showTime={{ format: 'HH:mm' }}
                                              format="dddd, D MMMM, YYYY - HH:mm"
                                              onChange={onChange}
                                              disabledDate={disablePastDates}
                                              disabledTime={disabledTime}
                                          />

                                      </Space>
                                  </Modal>
                              </div>
                          </div>
                              <div className={styles.line}></div>
                          </div>
                            )}
                          </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
