type ButtonProps = {
    text?: string;
    iconLeft?: React.ReactNode;
    iconRight?: React.ReactNode;
    type?: "button" | "submit" | "reset";
    variant?: "primary" | "secondary";
    onClick?: () => void;
}

export function Button({text, iconLeft, iconRight, type, variant = "primary", onClick} : ButtonProps) {
    return(
        <button onClick={onClick} type={type} className={`transition-colors cursor-pointer flex items-center justify-center gap-4 py-6 rounded-sm text-[16px] ${variant === "primary" ? "bg-[#53FC18] text-[#0B3900] hover:bg-[#53FC18]/90" : "bg-[#191c1f] text-[#bbccb0] border border-[#3d4b35]/30 hover:bg-[#1d2023] hover:text-white"}`}>
            {iconLeft && <span className="flex items-center justify-center">{iconLeft}</span>}
            {text}
            {iconRight && <span className="flex items-center justify-center">{iconRight}</span>}
        </button>
    )
}