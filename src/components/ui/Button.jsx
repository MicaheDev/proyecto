import clsx from "clsx";

export var Button = {
  view(vnode) {
    const {
      size = "md",
      variant = "primary",
      class: extraClass,
      ...rest
    } = vnode.attrs;
    return (
      <button
        role="button"
        class={clsx(
          "text-nowrap border-4 tracking-[0.8px] transition-[transform,box-shadow,filter] duration-100 ease-out active:shadow-none active:translate-y-[4px] hover:brightness-110 font-bold cursor-pointer select-none outline-none focus:outline-none",
          {
            "bg-blue-500 border-blue-800 text-white focus:border-blue-500 shadow-blue-800 focus:shadow-blue-500 focus:bg-blue-400":
              variant === "primary",
            "bg-transparent border-blue-800 text-blue-800 focus:border-blue-500 shadow-blue-800 focus:shadow-blue-500":
              variant === "secondary",
            "bg-red-500 text-white border-red-800 shadow-red-800 focus:border-red-500 focus:shadow-red-500 focus:bg-red-400":
              variant === "danger",
          },
          {
            "px-2 py-1 text-sm shadow-[0_3px_0] rounded-lg": size === "sm",
            "px-4 py-1.5 text-base shadow-[0_4px_0] rounded-xl": size === "md",
            "px-6 py-2 text-lg shadow-[0_4px_0] rounded-xl": size === "lg",
          },
          extraClass,
        )}
        {...rest}
      >
        {vnode.children}
      </button>
    );
  },
};
