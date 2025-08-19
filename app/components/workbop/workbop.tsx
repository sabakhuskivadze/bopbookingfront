"use client";

import { useRef } from "react";
import Card from "../card/card";
import styles from "./workbop.module.scss";
import { Carousel } from "antd";
import type { CarouselRef } from "antd/es/carousel";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";

export default function WorkBop() {
  const carouselRef = useRef<CarouselRef>(null);

  const next = () => {
    carouselRef.current?.next();
  };

  const prev = () => {
    carouselRef.current?.prev();
  };

  return (
    <div className={styles.workBop}>
      <h1>როგორ მუშაობს bop</h1>

      {/* Desktop (დიდ ეკრანებზე flex cards) */}
      <div className={`${styles.cards} ${styles.desktop}`}>
        <Card
          imgUrl={"/card1.svg"}
          title={"რეგისტრაცია"}
          step={"ნაბიჯი 1"}
          desc1={"გადიხარ რეგისტრაციას"}
          desc2={"ირჩევ შენთვის სასურველ ბარბერშოპს და ბარბერს"}
          desc3={"ირჩევ შენთვის სასურველ ბარბერს"}
        />
        <Card
          imgUrl={"/card2.svg"}
          title={"ჯავშანი"}
          step={"ნაბიჯი 2"}
          desc1={"ირჩევ მოცემული სიიდან თქვენთვის სასურველ დროს"}
          desc2={"თუ თქვენთვის სასურველი ბარბერი და დროა, ადასტურებთ და იხდით"}
        />
        <Card
          imgUrl={"/card2.svg"}
          title={"დაჯავშნილი"}
          step={"ნაბიჯი 3"}
          desc1={"მიდიხარ არჩეულ ბარბერშოპში"}
          desc2={"ანახებ ჯავშანს და სარგებლობ ბარბერშოპით"}
        />
      </div>

      {/* Mobile (პატარა ეკრანებზე კარუსელი) */}
      <div className={styles.mobile}>
        <div className={styles.carouselWrapper}>
          <Carousel ref={carouselRef} dots swipe>
            <div>
              <Card
                imgUrl={"/card1.svg"}
                title={"რეგისტრაცია"}
                step={"ნაბიჯი 1"}
                desc1={"გადიხარ რეგისტრაციას"}
                desc2={"ირჩევ შენთვის სასურველ ბარბერშოპს და ბარბერს"}
                desc3={"ირჩევ შენთვის სასურველ ბარბერს"}
              />
            </div>
            <div>
              <Card
                imgUrl={"/card2.svg"}
                title={"ჯავშანი"}
                step={"ნაბიჯი 2"}
                desc1={"ირჩევ მოცემული სიიდან თქვენთვის სასურველ დროს"}
                desc2={
                  "თუ თქვენთვის სასურველი ბარბერი და დროა, ადასტურებთ და იხდით"
                }
              />
            </div>
            <div>
              <Card
                imgUrl={"/card2.svg"}
                title={"დაჯავშნილი"}
                step={"ნაბიჯი 3"}
                desc1={"მიდიხარ არჩეულ ბარბერშოპში"}
                desc2={"ანახებ ჯავშანს და სარგებლობ ბარბერშოპით"}
              />
            </div>
          </Carousel>

          {/* Navigation buttons */}
          <button onClick={prev} className={styles.prevBtn}>
            <LeftOutlined />
          </button>
          <button onClick={next} className={styles.nextBtn}>
            <RightOutlined />
          </button>
        </div>
      </div>
    </div>
  );
}
