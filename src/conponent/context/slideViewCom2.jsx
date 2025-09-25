import React, { useEffect, useState } from 'react';
import { HiArrowRight } from "react-icons/hi2";
import { FaUtensilSpoon } from "react-icons/fa";

import img1 from '../../assets/images/3af1994dd29d950a41d5dc0408beb503.png';
import img2 from '../../assets/images/5ee1463c1674ff21ef3e47458ad79b77.png';
import img3 from '../../assets/images/35b368c9b8e4b45707d5d911df157d69.png';
import img4 from '../../assets/images/d77418f02ad0db1669432a3f0588b307.png';
import img5 from '../../assets/images/687014a7867271666d6b8d27353e15bf.png';
import img6 from '../../assets/images/297f3ed09d86325834c82d5774be61f7.png';
import img7 from '../../assets/images/be9f2a49bbc712b00ebe4ac5984f6b15.png';
import img8 from '../../assets/images/bb819e107785bbe12cd9dfef40054b84.png';
import img9 from '../../assets/images/1ba0ca6dc6c5f02bb40ba760dce5fbde.png';
import img10 from '../../assets/images/0e761ff1caa57fb5cd72bddf305daf6c.png';

const imgMap = { img1,img2,img3,img4,img5,img6,img7,img8,img9,img10 };


export default function SlideViewCom2({ imgs }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [maxIndex, setMaxIndex] = useState(0);
    const [autoSlide, setAutoSlide] = useState(true);
    const [lastClicked, setLastClicked] = useState(null); // "left" or "right"
    const CARD_WIDTH = 1200;
    
    useEffect(() => {
        const updateMaxIndex = () => {
            const newMax = Math.max(imgs.length-1, 0);
            setMaxIndex(newMax);
        };
    
        updateMaxIndex();
        window.addEventListener('resize', updateMaxIndex);
        return () => window.removeEventListener('resize', updateMaxIndex);
    }, [imgs.length]);
    
    useEffect(() => {
        if (!autoSlide) return;
    
        const interval = setInterval(() => {
            setCurrentIndex(prev => {
                const next = prev < maxIndex ? prev + 1 : 0;    //여기서 자동슬라이드 하나씩 옮기는데 수정하고싶다
                const direction = next > prev ? "right" : "left";
                setLastClicked(direction);
                return next;
            });
        }, 3000);
    
        return () => clearInterval(interval);
    }, [maxIndex, autoSlide]);
    
    const goToNextSlide = () => {
        setAutoSlide(false);
        setLastClicked("right");

        setCurrentIndex(prev => Math.min(prev + 5, maxIndex));
    };

    const goToPrevSlide = () => {
        setAutoSlide(false);
        setLastClicked("left");

        setCurrentIndex(prev => Math.max(prev - 5, 0));
    };

    return (
        <div className='h-[700px]'>
            <div className="w-[1200px] h-[512px] mt-10 overflow-hidden">
                <div className="flex transition-transform duration-500" 
                     style={{ width: `${imgs.length * 1200}px`, transform: `translateX(-${currentIndex * CARD_WIDTH}px)` }}
                >
                    {imgs.map((group, groupIdx) => (
                        <div key={groupIdx} className="flex gap-2 w-[1200px] shrink-0">
                            <img src={imgMap[group[0].src]} alt="" className="rounded-2xl h-[512px] w-[400px] object-cover" />

                            <div className="flex flex-wrap gap-2">
                                {group.slice(1).map((item, idx) => (
                                    <div key={idx} className="flex bg-white w-[410px] rounded-2xl relative">
                                        <img src={imgMap[item.src]} alt="" className="rounded-2xl object-cover" />
                                        <p className="text-[16px] font-semibold mt-[25px] ml-[20px]" style={{ color: item.color }}>
                                            {item.title}
                                        </p>
                                        <div className="w-[45px] h-[45px] absolute right-[17px] bottom-[17px] rounded-full text-[30px] text-white flex items-center justify-center"
                                            style={{ backgroundColor: item.color }}>
                                            <HiArrowRight />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex items-center justify-center mt-8">
                {lastClicked === "left" ? (
                    <FaUtensilSpoon onClick={goToPrevSlide} className="size-8 text-pinkTitle mr-4 cursor-pointer hover:scale-110 transition-transform"/>
                ) : (
                    <div
                        onClick={goToPrevSlide}
                        className="h-[18px] w-[18px] bg-[#f3ccd5] rounded-full mr-4 cursor-pointer hover:scale-110 transition-transform"
                    ></div>
                )}

                {lastClicked === "right" ? (
                <FaUtensilSpoon onClick={goToNextSlide} className="size-8 text-pinkTitle cursor-pointer hover:scale-110 transition-transform" />
                ) : (
                    <div onClick={goToNextSlide} className="h-[18px] w-[18px] bg-[#f3ccd5] rounded-full cursor-pointer hover:scale-110 transition-transform"></div>
                )}
            </div>
        </div>
    );
}