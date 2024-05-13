import { useEffect, useState } from 'react';
import Countdown from 'react-countdown';

const CountdownSection = ({ targetDate }) => {

    const calculateTimeLeft = () => {
        const difference = +new Date(targetDate) - +new Date();
        let timeLeft = {};

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60)
            };
        }

        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearTimeout(timer);
    });

    return (
        <>
            {Object.keys(timeLeft).length === 0 ? (
                <span>Countdown Finished</span>
            ) : (
                <div className='items-center w-full h-[216px] sm:h-[118px] lg:h-[227px] bg-gradient-to-r from-[#2F439C] via-[#A63883] to-[#ED276D] grid grid-cols-2 sm:grid sm:grid-cols-4 gap-4 text-white font-bold text-[40px] leading-[48.76px] lg:text-[90px] lg:leading-[100px] '>
                    <div className='flex flex-col items-center drop-shadow-lg'>
                        {timeLeft.days > 0 ? timeLeft.days : "0"}
                        <div className='text-[16px] leading-[19.5px] lg:text-[30px] lg:leading-[36.57px] drop-shadow-lg'>{timeLeft.days > 1 ? "Days" : "Day"}</div>
                    </div>
                    <div className='flex flex-col items-center drop-shadow-lg'>
                            {timeLeft.hours > 0 ? timeLeft.hours : "0"}
                            <div className='text-[16px] leading-[19.5px] lg:text-[30px] lg:leading-[36.57px] drop-shadow-lg'>{timeLeft.hours > 1 ? "Hours" : "Hour"}</div>
                    </div>
                    <div className='flex flex-col items-center'>
                            {timeLeft.minutes > 0 ? timeLeft.minutes : "0"}
                            <div className='text-[16px] leading-[19.5px] lg:text-[30px] lg:leading-[36.57px]'>{timeLeft.minutes > 1 ? "Minutes" : "Minute"}</div>
                    </div>
                    <div className='flex flex-col items-center'>
                            {timeLeft.seconds > 0 ? timeLeft.seconds : "0"}
                            <div className='text-[16px] leading-[19.5px] lg:text-[30px] lg:leading-[36.57px]'>{timeLeft.seconds > 1 ? "Seconds" : "Second"}</div>
                    </div>
                </div>
            )}

        </>

    );
}

export default CountdownSection;