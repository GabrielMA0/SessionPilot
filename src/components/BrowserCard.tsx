type BrowserCardProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    text?: string;
    img?: string;
    OnClick?: () => void;
    selected?: boolean;
}

export function BrowserCard({ text, img, selected, ...props }: BrowserCardProps) {
    return (
        <button type="button" className={`hover:border-[#7BFF51] cursor-pointer border w-41.5 h-25 flex flex-col items-center justify-center gap-2 rounded-sm text-[14px] font-medium text-[#BBCCB0] ${selected ? 'border-[#7BFF51] bg-[#7BFF51]/20' : 'border-[#3D4B35]/30'}`} {...props}>
            {img && <img src={img} alt={text} width={30} height={30} />}
            {text}
        </button>
    )
}