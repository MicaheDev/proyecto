import clsx from "clsx";

export var Switch = {
  view(vnode) {
    const { variant = "primary", ...rest } = vnode.attrs;
    return (
      <label flex flex-col gap-2 w-min>
        <span font-bold>{vnode.children}</span>

        <div relative inline-flex items-center shrink-0>
          <input
            type="checkbox"
            role="switch"
            aria-checked={Boolean(rest.checked)}
            class="w-14 h-8 peer absolute inset-0 opacity-0 cursor-pointer m-0"
            {...rest}
          />

          <div
            w-14
            h-8
            rounded-lg
            border-4
            transition-colors
            duration-200
            ease-in-out
            bg-gray-200
            border-slate-300
            class={clsx(
              "peer-focus-visible:border-4 peer-focus-visible:border-blue-500",
              {
                "peer-checked:bg-blue-500 peer-checked:border-blue-800 peer-checked:bg-blue-400":
                  variant === "primary",
                "peer-checked:bg-teal-500 peer-checked:border-teal-800":
                  variant === "studio",
              }
            )}
          ></div>

          <div
            absolute
            left-1
            w-6
            h-6
            h-2_5
            bg-white
            rounded-lg
            border-4
            border-slate-300
            transition-transform
            duration-200
            ease-in-out
            peer-checked:translate-x-6
            shadow-sm
            class={clsx("peer-focus-visible:border-4 peer-focus-visible:border-blue-500 bottom-[3.5px] pointer-events-none", {
              "peer-checked:border-blue-800": variant === "primary",
              "peer-checked:border-teal-800": variant === "studio",
            })}
          ></div>
        </div>
      </label>
    );
  },
};