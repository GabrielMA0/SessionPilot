import { forwardRef } from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  placeholder?: string;
  icon?: React.ReactNode;
  type?: string;
  min?: string | number;
  max?: string | number;
  errors?: string | boolean;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, placeholder, icon, errors, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-2">
        <label className="font-medium text-[14px] text-[#BBCCB0]">
          {label}
        </label>

        <div className="relative">
          <span className="absolute left-6 bottom-0 top-0 flex items-center justify-center text-[#BBCCB0]">
            {icon}
          </span>

          <input
            ref={ref}
            type={props.type || "text"}
            placeholder={placeholder}
            className={`${
              errors
                ? "border-[#FF6B6B]"
                : "border-[#3D4B35]/30"
            } w-full border outline-none pl-18 px-6 py-4 rounded bg-[#0B0E11] rounded-b-sm text-[#E1E2E7] placeholder:text-[#323538]`}
            {...props}
          />
        </div>

        {errors && (
          <p className="text-[12px] text-[#FF6B6B]">
            {errors}
          </p>
        )}
      </div>
    );
  }
);