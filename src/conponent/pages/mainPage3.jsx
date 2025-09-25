import React from 'react';
import SlideView2 from '../context/slideViewCom2';


export default function mainPage3() {
    let slideArr = [
        [
            {'src' : 'img1', 'title':'', 'color' : ''},
            {'src' : 'img2', 'title':'진정한 티라미수 케이크', 'color' : '#d3a874'},
            {'src' : 'img3', 'title':'진정한 치즈 케이크', 'color' : '#ffe9a4'},
            {'src' : 'img4', 'title':'진정한 고구마 케이크', 'color' : '#f0c457'},
            {'src' : 'img5', 'title':'진정한 초콜릿 케이크', 'color' : '#a87b63'},
        ],
        [
            {'src' : 'img6', 'title':'', 'color' : ''},
            {'src' : 'img7', 'title':'더 듬뿍 청포도 케이크', 'color' : '#d3a874'},
            {'src' : 'img8', 'title':'더 듬뿍 복숭아 케이크', 'color' : '#ffe9a4'},
            {'src' : 'img9', 'title':'더 듬뿍 딸기 케이크', 'color' : '#f0c457'},
            {'src' : 'img10', 'title':'더 듬뿍 망고 케이크', 'color' : '#a87b63'},
        ]
    ];

    return (
        <div className='h-[900px] bg-[#ffe4ea] flex flex-col items-center'>
            <div className='text-center mt-20'>
                <p className='m-auto text-pinkTitle font-bold text-mainSize'>New Item</p>
                <p className='m-auto text-subTitle text-sm -mt-[10px]'>새로나온 배라의 신제품을 소개합니다.</p>
            </div>
            <div>
                <SlideView2 imgs={slideArr} />
            </div>
        </div>
    );
}

