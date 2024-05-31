import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

const ReusableCard = ({ img, field, name, info }) => {
    return ( 
        <div className={`${field === "EMPOWERING BUSINESS" || field === "ENRICHING LIVES" ? "sm:col-span-1" : field === "EMBRACING INNOVATION" ? "sm:col-span-2" : ""}`}>
            <Card className="w-[375px] h-[667px] sm:w-[281.25px] sm:h-[500px] md:w-[333.4px] md:h-[593px] lg:w-[309.38px] lg:h-[550px] xl:w-[375px] xl:h-[667px] card-size drop-shadow-[10px_10px_6px_rgba(0,0,0,0.08)]">
                <CardContent className="p-4 pr-0">
                    {img}
                </CardContent>
                <CardHeader className="card-title sm:py-0 sm:px-4 xl:p-6 gap-2 md:gap-4">
                    <CardTitle className={`text-[#2F439C] font-bold text-[20px] leading-[24.38px] sm:text-[16px] sm:leading-[18px] md:text-[20px] md:leading-[24.38px] ${field === "DIGITAL TRANSFORMATION" || field === "PRODUCT INNOVATION" ? "breakout-set-a" : ""}`} >{field}</CardTitle>
                    <CardTitle className="font-bold text-[20px] leading-[24.38px] sm:text-[16px] sm:leading-[18px] md:text-[20px] md:leading-[24.38px] sm:!mt-0 card-name">{name}</CardTitle>
                </CardHeader>
                <CardContent className="text-[14px] leading-[17.07px] sm:text-[12px] sm:leading-[16px] md:text-[14px] text-[#494949] mx-12 p-0 sm:p-6 sm:pt-4 sm:pb-0 sm:mx-4 xl:pb-6 xl:mx-6 md:leading-[17.07px] card-desc">
                    <ul className="!list-disc list-outside">{info}</ul>
                </CardContent>
            </Card>
        </div>
     );
}
 
export default ReusableCard;