import React, { useEffect, useState } from 'react';
import brImg from '../assets/images/h_logo.png';
import { GoPerson } from "react-icons/go";
import { BiSearch } from "react-icons/bi";

export default function Navbar() {
    const menuStyle = 'font-bold mr-6 text-sm';
    const [menutextStyle ,setmenutextStyle] = useState('text-[#37271f]')
    const [navbarCss, setNavbarCss] = useState('bg-navbar_bg');
    const [navbarCss2, setNavbarCss2] = useState(null);
    const [icon, setIcon] = useState('border-brand');
    const [icon2, setIcon2] = useState('border-brand');

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            setNavbarCss(scrollY > 0 ? 'bg-[#f986bd] ' : 'bg-navbar_bg');
            setNavbarCss2(scrollY > 0 ? 'fixed top-0 left-0 z-50' : '');
            setmenutextStyle(scrollY > 0 ? 'text-[white]' : 'text-[#37271f]');
            setIcon(scrollY > 0 ? 'border-[white]' : 'border-brand');
            setIcon2(scrollY > 0 ? 'text-[white]' : 'text-brand');
            
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    
    return (
        <div className= {`${navbarCss} w-full h-24 flex items-center place-content-between ${navbarCss2}`}>
            <div className='flex items-center ml-24'>
                <img  src={brImg} alt='' className='mr-12'></img>
                <button className = {`${menuStyle} ${menutextStyle}`}>Menu</button>
                <button className = {`${menuStyle} ${menutextStyle}`}>BR Play</button>
                <button className = {`${menuStyle} ${menutextStyle}`}>BR Story</button>
                <button className = {`${menuStyle} ${menutextStyle}`}>Deliver/Store</button>
            </div>
            <div className='flex mr-36 items-center'>
                <div className= {`flex w-44 h-10 border-b-2 ${icon} justify-end items-center mr-4`}>
                    <BiSearch className={`text-3xl ${icon2}`}/>
                </div>
                <div className="flex items-center h-16">
                    <GoPerson className= {`text-4xl ${menutextStyle}`} />
                </div>
            </div>
        </div>
    );
}