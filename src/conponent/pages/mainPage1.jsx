import React, { useState } from 'react';
import frameImg from '../../assets/images/bg_hero_frame.png';
import evetImg1 from '../../assets/images/3873d78434b3a9e02c5c6917eb17a619.png';
import evetImg2 from '../../assets/images/38f9e9163c37c3ffed5d0449ec713b69.png';
import evetImg3 from '../../assets/images/f56c29655038345b76381bbc8d0d5fbf.png';
import { RiCloseLargeFill } from 'react-icons/ri';

export default function MainPage1() {
    const [visible, setVisible] = useState([true, true, true]);
    const [animating, setAnimating] = useState(false);

    const hideImages = () => {
        setAnimating(true);
        setTimeout(() => setVisible([false, true, true]), 0);
        setTimeout(() => setVisible([false, false, true]), 300);
        setTimeout(() => setVisible([false, false, false]), 600);
        setTimeout(() => setAnimating(false), 900);
    };

    const showImages = () => {
        setAnimating(true);
        setTimeout(() => setVisible([true, false, false]), 0);
        setTimeout(() => setVisible([true, true, false]), 300);
        setTimeout(() => setVisible([true, true, true]), 600);
        setTimeout(() => setAnimating(false), 900);
    };

    const toggleImages = () => {
        if (animating) return;
        if (visible.every(v => v)) {
            hideImages();
        } else {
            showImages();
        }
    };

    const imageClass = (isVisible) =>
        `transition-all duration-500 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`;

    return (
        <div className="bg-navbar_bg w-full h-[810px] relative mx-auto min-w-[1510px]">
            <div className="relative bg-bgImg w-[1450px] h-[770px] bg-no-repeat bg-contain bg-center mx-auto rounded-[210px]">
                <img
                    className="absolute h-[830px] w-[1510px] -mt-16 left-1/2 translate-x-[-50%] z-60"
                    src={frameImg}
                    alt=""
                />
                <div className="absolute top-1/2 -translate-y-1/2 right-6 flex flex-col items-end mr-8 z-20 overflow-hidden w-[350px]">
                <img src={evetImg1} alt="" className={`mb-4 h-[240px] ${imageClass(visible[0])}`} />
                <img src={evetImg2} alt="" className={`mb-4 h-[200px] ${imageClass(visible[1])}`} />
                <img src={evetImg3} alt="" className={`h-[200px] ${imageClass(visible[2])}`} />
                <div
                    className={`absolute bottom-5 bg-white opacity-70 h-[55px] w-[55px] rounded-full flex items-center justify-center cursor-pointer transition-all duration-500 ${
                    visible.every(v => !v) ? 'right-10' : 'left-0'
                    }`}
                    onClick={toggleImages}
                >
                    <RiCloseLargeFill className="text-2xl" />
                </div>
                </div>
            </div>
        </div>
    );
}