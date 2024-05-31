import { Menu } from 'lucide-react';
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerTrigger,
} from "@/components/ui/drawer";
import { FaFacebookF } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { RxCross1 } from "react-icons/rx";


const DrawerLeft = () => {

    const handleLinkClick = (e, targetId) => {
        e.preventDefault();
        // Close the drawer and scroll to the target after a delay
        setTimeout(() => {
            document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 350);
    };

    return (
        <Drawer direction="left">
            <DrawerTrigger>
                <Menu className="cursor-pointer" color="#2F439C" size={64} />
            </DrawerTrigger>
            <DrawerContent showBar className="mt-0 z-50 h-screen top-0 left-0 right-auto w-screen md:w-[500px] rounded-none" >
                <div className='absolute top-0 right-0 left-auto m-5'>
                    <DrawerClose>
                        <RxCross1 size={40} />
                    </DrawerClose>
                </div>
                <div className="mx-auto my-auto w-full max-w-sm">
                    <div className="flex flex-col p-4 gap-20">
                        <ul className="flex flex-col items-center justify-center text-[50px] leading-[60.95px] text-[#303030] font-bold gap-3">
                            <li className='text-[#2F439C]'>33rd VABC</li>
                            <a onClick={(e) => handleLinkClick(e, 'speakers')}><DrawerClose><li className='cursor-pointer transition-all ease-in-out duration-300 hover:text-[#2F439C]'>Speakers</li></DrawerClose></a> 
                            <a onClick={(e) => handleLinkClick(e, 'events')}><DrawerClose><li className='cursor-pointer transition-all ease-in-out duration-300 hover:text-[#2F439C]'>Schedules</li></DrawerClose></a>
                            <a onClick={(e) => handleLinkClick(e, 'tripleesection')}><DrawerClose><li className='cursor-pointer transition-all ease-in-out duration-300 hover:text-[#2F439C]'>PCCI</li></DrawerClose></a>
                            <a target="_blank" rel="noopener noreferrer" href="https://www.eventbrite.com/e/33rd-visayas-area-business-conference-tickets-881212539427"><li className='cursor-pointer transition-all ease-in-out duration-200 hover:text-[#2F439C]'>Buy Ticket</li></a>
                        </ul>
                        <div className='flex flex-row justify-center gap-6'>
                            <a className='cursor-pointer transition-all ease-in-out hover:text-[#2F439C]' target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/philchamberiloilo/"><div className='bg-gradient-to-r from-[#31439C] to-[#BB2D7B] text-white p-5 rounded-full flex border-transparent hover:bg-slate-700 transition-all duration-300 ease-in-out cursor-pointer' ><FaFacebookF size={45} /></div></a> 
                            <a className='cursor-pointer transition-all ease-in-out hover:text-[#2F439C]' target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/pcci_iloilo"><div className='bg-gradient-to-r from-[#31439C] to-[#BB2D7B] text-white p-5 rounded-full flex border-transparent hover:bg-slate-700 transition-all duration-300 ease-in-out cursor-pointer'><FaInstagram size={45} /></div></a>
                        </div>
                    </div>
                </div>
            </DrawerContent>
        </Drawer>
    );
}

export default DrawerLeft;