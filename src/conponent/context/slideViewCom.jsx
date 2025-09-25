import React, { useEffect, useRef, useState } from 'react';
import { FaUtensilSpoon } from "react-icons/fa";
import img1 from '../../assets/images/e5546c5856ce3916f7dab4326579054a.png';
import img2 from '../../assets/images/2c82d610c2810957b7a1b1af56c6ba62.png';
import img3 from '../../assets/images/51e23533509e70040c90ec74acaf8d62.png';
import img4 from '../../assets/images/77d02a88c6a3e30e2fe972aab0df0953.png';
import img5 from '../../assets/images/0143a84def93d9c70ed42612fb8af488.png';
import img6 from '../../assets/images/388539cae1fd5d2f219392ad712b21ff.png';
import img7 from '../../assets/images/e838323eb4b7ffe862637d561d7771eb.png';

const imgMap = {
    img1, img2, img3, img4, img5, img6, img7
};

export default function SlideView({ imgs }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [maxIndex, setMaxIndex] = useState(0);
    const [autoSlide, setAutoSlide] = useState(true);
    const [lastClicked, setLastClicked] = useState(null); // "left" or "right"

    const containerRef = useRef(null);
    const CARD_WIDTH = 256 + 44;
    const ITEMS_PER_PAGE = 5;

    useEffect(() => {
        const updateMaxIndex = () => {
            const newMax = Math.max(imgs.length - ITEMS_PER_PAGE, 0);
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
        <>
            <div className="relative w-full overflow-hidden" ref={containerRef}>
                <div
                    className="flex transition-transform duration-700 ease-in-out"
                    style={{
                        transform: `translateX(-${currentIndex * CARD_WIDTH}px)`
                    }}
                >
                    {imgs.map((item, idx) => (
                        <div key={idx} className="w-64 shrink-0 bg-white p-2 rounded-xl mr-11" >
                            <img src={imgMap[item.src]} alt="" className="w-64 rounded-t-[120px]" />
                            <p className="h-[55px] text-[13px] text-[#d9bb97] flex items-center border-b-2 border-[#d9bb97]"> {item.text1} </p>
                            <p className="text-[15px] mt-4">{item.text2}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex items-center justify-center mt-7">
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
        </>
    );
}
