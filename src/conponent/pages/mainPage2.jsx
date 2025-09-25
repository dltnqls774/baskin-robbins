import React from 'react';
import SlideView from '../context/slideViewCom';

export default function mainPage2() {
    let slidArr = [
        {'src' : 'img1', 'text1' : '2025-05-05 ~ 소진시까지', 'text2' : '해피볼 티니핑 요정 프린세스 랜덤 피규어' },
        {'src' : 'img2', 'text1' : '2025-05-05 ~ 소진시까지', 'text2' : '해피볼 티니핑 요정 프린세스 랜덤 피규어' },
        {'src' : 'img3', 'text1' : '2025-05-05 ~ 소진시까지', 'text2' : '해피볼 티니핑 요정 프린세스 랜덤 피규어' },
        {'src' : 'img4', 'text1' : '2025-05-05 ~ 소진시까지', 'text2' : '해피볼 티니핑 요정 프린세스 랜덤 피규어' },
        {'src' : 'img5', 'text1' : '2025-05-05 ~ 소진시까지', 'text2' : '해피볼 티니핑 요정 프린세스 랜덤 피규어' },
        {'src' : 'img6', 'text1' : '2025-05-05 ~ 소진시까지', 'text2' : '해피볼 티니핑 요정 프린세스 랜덤 피규어' },
        {'src' : 'img6', 'text1' : '2025-05-05 ~ 소진시까지', 'text2' : '해피볼 티니핑 요정 프린세스 랜덤 피규어' },
    ];

    return (
        <div className='h-[800px] flex flex-col items-center '>
            <div className='text-center mt-20'>
                <p className='m-auto text-pinkTitle font-bold text-mainSize'>Promotion</p>
                <p className='m-auto text-subTitle text-sm -mt-[10px]'>배라의 다양한 혜택과 이벤트를 만나보세요</p>
            </div>
            
            <div className='h-[400px] w-[1500px] mt-[80px]'>
                <SlideView imgs={slidArr} />
            </div>
        </div>
    );
}

