import React from "react";

type CreateBtnProps = {
  type?: "submit" | "button" | "reset";
  value: string;
  loading?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  disabled?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function CreateButton({
  type = "submit",
  value,
  onClick,
  className = "",
  loading = false,
  disabled = false,
  ...props
}: CreateBtnProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        my-2
        bg-[rgba(16,53,163,0.57)] 
        hover:bg-[rgba(16,53,163,0.7)] 
        text-white 
        px-4 py-2 
        rounded 
        w-full
        cursor-pointer 
        text-sm sm:text-base 
        transition-colors 
        disabled:opacity-50 
        disabled:cursor-not-allowed
        flex items-center justify-center gap-2
        select-none
        caret-transparent
        ${className}
      `}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
      )}
      {loading ? "Loading..." : value}
    </button>
  );
}
