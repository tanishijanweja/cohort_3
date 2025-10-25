import React, { forwardRef } from "react";

interface InputProps {
  placeholder: string;
  type?: string;
  ref?: React.Ref<HTMLInputElement>;
}

function InputFunction(
  { placeholder, type = "text" }: InputProps,
  ref: React.Ref<HTMLInputElement>
) {
  return (
    <div>
      <input
        ref={ref}
        placeholder={placeholder}
        type={type}
        className="px-4 py-2 border rounded m-2"
      />
    </div>
  );
}

export const Input = forwardRef(InputFunction);
