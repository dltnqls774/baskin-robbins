import React from 'react';
import img1 from '../../assets/images/img_farm.png';
import img2 from '../../assets/images/img_dream.png';
import img3 from '../../assets/images/img_link.png';

export default function mainPage5() {
    return (
        <div className='h-[900px] bg-[#f4e8df] flex flex-col items-center'>
            <div className='text-center pt-[100px]'>
                <p className='text-pinkTitle font-bold text-mainSize'>Be Better</p>
                <p className='text-subTitle text-sm -mt-[10px]'>배라가 사회와 함께 하는 방법, 가치 있는 같이</p>
            </div>
            <div className='w-[1112px] h-[540px] mt-[40px] flex gap-3 flex-wrap'>
                <div className='w-[550px] h-[263px] bg-white rounded-md flex'>
                    <img src={img1}></img>
                    <div className='ml-[20px] mt-[30px]'>
                        <p className='text-[22px] font-bold text-[#947244]'>핑크팜 캠페인</p>
                        <p className='text-[15px] text-[#464646] font-bold mt-[5px]'>지역 농가 상생 프로젝트</p>
                    </div>
                </div>
                <div className='w-[550px] h-[263px] bg-white rounded-md flex'>
                    <img src={img2}></img>
                    <div className='ml-[20px] mt-[30px]'>
                        <p className='text-[22px] font-bold text-[#fd565a]'>핑크드림 캠페인</p>
                        <p className='text-[15px] text-[#464646] font-bold mt-[5px]'>청소년 자립 지원 프로젝트</p>
                    </div>
                </div>
                <div className='w-[550px] h-[263px] bg-white rounded-md flex'>
                    <img src={img3}></img>
                    <div className='ml-[20px] mt-[30px]'>
                        <p className='text-[22px] font-bold text-[#00a000]'>핑크링크 캠페인</p>
                        <p className='text-[15px] text-[#464646] font-bold mt-[5px]'>중소기업 콜라보 프로젝트</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

