import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

const ReusableCard = ({ img, field, name, info }) => {
    return ( 
        <div>
            <Card className="w-[375px] h-[667px] drop-shadow-[10px_10px_6px_rgba(0,0,0,0.08)]">
                <CardContent className="p-4 pr-0">
                    {img}
                </CardContent>
                <CardHeader className="gap-4">
                    <CardTitle className="text-[#2F439C] font-bold text-[20px] leading-[24.38px]" >{field}</CardTitle>
                    <CardTitle className="font-bold text-[20px] leading-[24.38px]">{name}</CardTitle>
                </CardHeader>
                <CardContent className="text-[14px] text-[#494949] leading-[17.07px]">
                    {info}
                </CardContent>
            </Card>
        </div>
     );
}
 
export default ReusableCard;