import React from 'react';
import img1 from '../../assets/images/38ec45e00b62db0f26e4ee90ce889841.png';
import img2 from '../../assets/images/99847b6c140916bfe27eceea5c2ed9dc.png';

export default function mainPage4() {
    return (
        <div className='h-[900px] bg-bg_play bg-repeat-x bg-[length:347px_100%] pt-[50px]'>
            <div className='bg-bg_play_light bg-no-repeat bg-[center_top]' >
                <div className='text-center pt-[100px]'>
                    <p className='text-[#37110e] font-bold text-mainSize'>BR Play</p>
                    <p className='text-[#37110e] text-sm'>배라와 함께한 당신의 다양한 의견을 듣습니다.</p>
                </div>
                <div className='flex justify-center gap-4 mt-[20px]'>
                    <img src={img1} className='drop-shadow-[5px_5px_10px_rgba(0,0,0,0.5)]' />
                    <img src={img2} className='drop-shadow-[5px_5px_10px_rgba(0,0,0,0.5)]' />
                </div>
            </div>
        </div>
    );
}

