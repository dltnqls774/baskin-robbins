import React from 'react';
import BRlogo from '../../assets/images/h_logo_2.png';

import footer_logo01 from '../../assets/images/footer_logo01.png';
import footer_logo02 from '../../assets/images/footer_logo02.png';
import footer_logo03 from '../../assets/images/footer_logo03.png';
import footer_logo04 from '../../assets/images/footer_logo04.png';
import footer_logo05 from '../../assets/images/footer_logo05.png';

import btn_app from '../../assets/images/btn_app.png';
import btn_facebook from '../../assets/images/btn_facebook.png';
import btn_instagram from '../../assets/images/btn_instagram.png';
import btn_magazine from '../../assets/images/btn_magazine.png';
import btn_youtube from '../../assets/images/btn_youtube.png';


export default function mainPage7() {
    return (
        <div className='w-[100%] h-[600px] bg-[#1c1b18]'>
            <div className='h-[100%] w-[1500px] flex flex-col items-center mx-auto '>
                <div className='w-[100%] flex pt-[41px] justify-between'>
                    <a href="https://www.baskinrobbins.co.kr/" className='text-bottomTop'>신규 직영점 입점제의</a>
                    <a href="https://www.baskinrobbins.co.kr/" className='text-bottomTop'>점포개설문의</a>
                    <a href="https://www.baskinrobbins.co.kr/" className='text-bottomTop'>채용문의</a>
                    <a href="https://www.baskinrobbins.co.kr/" className='text-bottomTop'>윤리신고센터</a>
                    <a href="https://www.baskinrobbins.co.kr/" className='text-bottomTop'>해피포인트카드 이용약관</a>
                    <a href="https://www.baskinrobbins.co.kr/" className='text-bottomTop'>배스킨라빈스 리워드 이용약관</a>
                    <a href="https://www.baskinrobbins.co.kr/" className='text-bottomTop'>개인정보처리방침</a>
                    <a href="https://www.baskinrobbins.co.kr/" className='text-bottomTop'>영상정보처리기기운영관리방침</a>
                    <a href="https://www.baskinrobbins.co.kr/" className='text-bottomTop'>안전보건 경영방침</a>
                    <a href="https://www.baskinrobbins.co.kr/" className='text-bottomTop'>공정거래지율준수</a>
                    <a href="https://www.baskinrobbins.co.kr/" className='text-bottomTop'>거래희망회사 사전등록</a>
                </div>
                <div className='flex w-[100%] mt-[50px]'>
                    <div className='flex w-[300px] h-[350px] flex-col'>
                        <img src={BRlogo} alt='' className='w-[90px] h-[100px] mb-[20px]'></img>
                        <p className='text-bottomLeft'> 사업자 등록번호 : 303-81-09535</p>
                        <p className='text-bottomLeft'> 비알코리아(주) 대표이사 도세호</p>
                        <p className='text-bottomLeft'> 서울특별시 서초구 남부순환로 2620(양재동 11-149번지)</p>
                        <p className='text-bottomLeft'> TEL : 080-555-3131</p>
                        <p className='text-bottomLeft'> 개인정보관리책임자 : 이경은/실장</p>
                        <p className='text-bottomEmail'>Copyright © 2023 BRKOREA Company. All Rights Reserved.</p>
                    </div>
                    <div className='flex w-[1200px] h-[350px] justify-between'>
                        <ul>
                            <li className='text-bottomMenu'>Menu</li>
                            <li className='text-subMenu'>이달의 맛</li>
                            <li className='text-subMenu'>아이스크림</li>
                            <li className='text-subMenu'>프리백</li>
                            <li className='text-subMenu leading-5'>아이스크림<br/>케이크</li>
                            <li className='text-subMenu'>디저트</li>
                            <li className='text-subMenu'>음료</li>
                            <li className='text-subMenu'>커피</li>
                        </ul>
                        <ul>
                            <li className='text-bottomMenu'>BR Play</li>
                            <li className='text-subMenu'>이벤트</li>
                            <li className='text-subMenu'>배라광장</li>
                            <li className='text-subMenu'>BR레시피</li>
                            <li className='text-subMenu'>마이플레이버리스트</li>
                        </ul>
                        <ul>
                            <li className='text-bottomMenu'>BR Story</li>
                            <li className='text-subMenu'>브래드 스토리</li>
                            <li className='text-subMenu'>이달의 맛<br/>히스토리</li>
                            <li className='text-subMenu'>Be Better</li>
                        </ul>
                        <ul>
                            <li className='text-bottomMenu'>Delivery/Store</li>
                            <li className='text-subMenu'>매장 찾기</li>
                            <li className='text-subMenu leading-5'>100flavor<br/>플래그십스토어</li>
                            <li className='text-subMenu'>워크샵 by 배스킨라빈스</li>
                            <li className='text-subMenu'>점포개설문의</li>
                            <li className='text-subMenu'>배달주문</li>
                            <li className='text-subMenu'>단체주문</li>
                        </ul>
                        <ul>
                            <li className='text-bottomMenu'>배라앱</li>
                            <li className='text-subMenu leading-5'>배라앱 소개 및<br/>다운로드</li>
                        </ul>
                        <ul>
                            <li className='text-bottomMenu leading-7'>Information<br/>Center</li>
                            <li className='text-subMenu'>고객센터</li>
                            <li className='text-subMenu'>소비자중심경영(CCM)</li>
                            <li className='text-subMenu'>공지사항</li>
                            <li className='text-subMenu'>보도자료</li>
                            <li className='text-subMenu'>공정거래자율준수</li>
                        </ul>
                    </div>
                </div>
                <div className='w-[100%] h-[50px] flex justify-between'>
                    <div className='w-[500px] flex gap-12'>
                        <img src={footer_logo01} alt='' className='logoImg'></img>
                        <img src={footer_logo02} alt='' className='logoImg'></img>
                        <img src={footer_logo03} alt='' className='logoImg'></img>
                        <img src={footer_logo04} alt='' className='logoImg'></img>
                        <img src={footer_logo05} alt='' className='logoImg'></img>
                    </div>
                    <div className='w-[600px] flex justify-between'>
                        <img src={btn_app} alt='' className='logoImg'></img>
                        <img src={btn_facebook} alt='' className='logoImg'></img>
                        <img src={btn_instagram} alt='' className='logoImg'></img>
                        <img src={btn_magazine} alt='' className='logoImg'></img>
                        <img src={btn_youtube} alt='' className='logoImg'></img>
                        <select className="w-[160px] h-[40px] bg-white text-black rounded-full shadow-md px-4 py-2 text-sm font-medium border border-gray-200 focus:outline-none">
                            <option value=''>SPC그룹사이트</option>
                            <option value=''>SPC MAGAZINE</option>
                            <option value=''>해피포인트카드</option>
                            <option value=''>파스쿠찌</option>
                            <option value=''>삼립</option>
                            <option value=''>파리바게뜨</option>
                            <option value=''>던킨</option>
                            <option value='' selected="selected">FAMILY SITE</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>
    );
}

