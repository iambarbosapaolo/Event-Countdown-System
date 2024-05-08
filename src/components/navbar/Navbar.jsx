import { useState } from "react";

import logo from "@/images/Logo.png";
import { Button } from "@/components/ui/button";
import DrawerLeft from "./DrawerLeft";

const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
        <>
            <div className="w-full bg-transparent z-10 shadom-sm absolute">
                <div className="py-4 border-b-[1px]">
                    <div className="max-w-[2520px] mx-auto xl:px-20 md:px-10 sm:px-2">
                        <div className="relative flex flex-row items-center justify-between gap-3 md:gap-0 mx-4 md:mx-0">
                            <DrawerLeft />
                            <div className="md:absolute md:left-1/2 md:transform md:-translate-x-1/2">
                                <img src={logo} />
                            </div>
                            <div className="hidden md:block">
                                <a target="_blank" rel="noopener noreferrer" href="https://www.eventbrite.com/e/33rd-visayas-area-business-conference-tickets-881212539427">
                                    <Button className="bg-gradient-to-r from-[#EE2B6C] via-[#F78A62] to-[#FCB148] rounded-full px-8 w-52 flex justify-between font-bold text-white" variant="outline">
                                        <span >BUY TICKET</span> <span>→</span>
                                    </Button>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>

    );
}

export default Navbar;