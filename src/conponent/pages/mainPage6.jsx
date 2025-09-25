import React from 'react';
import img1 from '../../assets/images/img_store_map.png';
import img2 from '../../assets/images/img_story_story.png';
import SlideView3 from '../context/slideViewCom3';


export default function mainPage6() {
    return (
        <div className='h-[1200px] flex flex-col items-center'>
            <div className='text-center pt-[100px]'>
                <p className='text-pinkTitle font-bold text-mainSize'>BR Benefit</p>
                <p className='text-subTitle text-sm -mt-[10px]'>배라와 함께 다양한 혜택을 즐기세요</p>
            </div>

            <div className='h-[350px] w-[1600px] mt-[30px] mx-auto'>
                <SlideView3/>
            </div>
            
            <div className='h-[340px] w-[1500px] mt-[100px] flex'>
                <div>
                    <div className='flex ml-[80px]'>
                        <p className='text-[45px] text-pinkTitle font-bold'>Store</p>
                        <p className='text-[14px] text-[#858585] leading-4 font-medium p-7'>내 주변 가까운 <br/> 배스킨라빈스 매장을 찾아보세요</p>
                    </div>
                    <img src={img1} alt=''></img>
                </div>
                <div className='ml-[80px]'>
                    <div className='flex'>
                        <p className='text-[45px] text-pinkTitle font-bold'>BR Way</p>
                        <p className='text-[14px] text-[#858585] leading-4 font-medium p-7'>오랜 시간 우리 곁에 함께한<br/> 배스킨라빈스의 이야기</p>
                    </div>
                    <img src={img2} alt='' className='-mt-[100px] ml-[10px]'></img>
                </div>
            </div>
        </div>
    );
}

