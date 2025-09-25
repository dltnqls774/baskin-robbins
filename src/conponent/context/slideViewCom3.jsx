import React, { useEffect, useRef, useState } from "react";
import img1 from "../../assets/images/1f65736ce5804613ab9dfa254b5ca5a9.png";
import img2 from "../../assets/images/5beb2cafd47014e7ba53c5a0206ef6f9.png";
import img3 from "../../assets/images/963d28f934a6390bb386908b0b37bf15.png";
import img4 from "../../assets/images/c9b25ee4553b2ecfc6da305bdc5de276.png";
import img5 from "../../assets/images/8e5747a04cbeb6c854716c824d19ec27.png";
import img6 from "../../assets/images/cd99fb2f46c76c61090adc4c446f29c0.png";
import img7 from "../../assets/images/1f65736ce5804613ab9dfa254b5ca5a9.png";
import img8 from "../../assets/images/5beb2cafd47014e7ba53c5a0206ef6f9.png";
import img9 from "../../assets/images/963d28f934a6390bb386908b0b37bf15.png";

export default function SlideViewCom3() {
    const imgMap = [img1, img2, img3, img4, img5, img6, img7, img8, img9];

    const containerRef = useRef(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [maxIndex, setMaxIndex] = useState(0);
    const [lastClicked, setLastClicked] = useState(null); // "left" or "right"
    const [cardWidth, setCardWidth] = useState(0);
    const ITEMS_PER_PAGE = 5;

    useEffect(() => {
        if (containerRef.current) {
        const card = containerRef.current.querySelector("img");
        if (card) {
            const style = getComputedStyle(containerRef.current);
            const gap = parseInt(style.gap) || 0;
            setCardWidth(card.offsetWidth + gap);
        }
        }
    }, []);

    useEffect(() => {
        const newMax = Math.max(imgMap.length - ITEMS_PER_PAGE, 0);
        setMaxIndex(newMax);
    }, [imgMap.length]);

    useEffect(() => {
        const interval = setInterval(() => {
        setCurrentIndex((prev) => {
            const next = prev < maxIndex ? prev + 1 : 0;
            setLastClicked("right");
            return next;
        });
        }, 3000);

        return () => clearInterval(interval);
    }, [maxIndex]);

    return (
        <div className="w-[100%] overflow-hidden">
        <div
            ref={containerRef}
            className="flex gap-5 transition-transform duration-500 ease-in-out"
            style={{
            transform: `translateX(-${currentIndex * cardWidth}px)`,
            }}
        >
            {imgMap.map((item, idx) => (
            <img
                key={idx}
                src={item}
                alt={`slide-${idx}`}
                className="w-[300px] h-[300px] rounded-2xl"
            />
            ))}
        </div>
        </div>
    );
}
