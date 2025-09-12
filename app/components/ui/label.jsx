"use client";

import * as React from "react";

const Label = React.forwardRef(({ className, required, ...props }, ref) => {
  return (
    <label
      ref={ref}
      className={`block text-sm font-medium leading-none text-text-secondary mb-2 peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${
        className || ""
      }`}
      {...props}
    >
      {props.children}
      {required && <span className="ml-1 text-red-500">*</span>}
    </label>
  );
});

Label.displayName = "Label";

export { Label };
