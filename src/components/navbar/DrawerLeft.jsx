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
                            <li>Speakers</li>
                            <li>Schedules</li>
                            <li>PCCI</li>
                            <li>Buy Ticket</li>
                        </ul>
                        <div className='flex flex-row justify-center gap-6'>
                            <div className='bg-slate-700 text-white p-3 rounded-full flex border-transparent hover:bg-transparent hover:text-color-bg transition-all duration-300 ease-in-out cursor-pointer' ><FaFacebookF size={50} /></div>
                            <div className='bg-slate-700 text-white p-3 rounded-full flex border-transparent hover:bg-transparent hover:text-color-bg transition-all duration-300 ease-in-out cursor-pointer'><FaInstagram size={50} /></div>
                        </div>
                    </div>
                </div>
            </DrawerContent>
        </Drawer>
    );
}

export default DrawerLeft;