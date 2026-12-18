export const Input = {
  oninit(vnode) {
    vnode.state.showPassword = false;
  },

  view(vnode) {
    const { id, type, ...rest } = vnode.attrs;
    const isPassword = type === "password";

    return (
      <label relative flex w-min flex-col gap-2 for={id}>
        <span font-bold>{vnode.children}</span>
        <input
          bg="gray-50"
          h-12
          p="x-2"
          inline-flex
          justify-center
          items-center
          border="4 rounded-xl slate-300 focus:sky-500"
          outline-none
          focus:outline-none
          font-bold
          placeholder:font-bold
          id={id}
          type={
            isPassword ? (vnode.state.showPassword ? "text" : "password") : type
          }
          {...rest}
        />
        {isPassword && (
          <button
            rounded-lg
            w-8
            h-8
            bg-white
            absolute
            bottom-2
            my-auto
            right-2
            inline-flex
            justify-center
            items-center
            type="button"
            font-bold
            border="4 transparent rounded-lg focus:sky-500"
            outline-none
            focus:outline-none
            onclick={() => {
              vnode.state.showPassword = !vnode.state.showPassword;
            }}
          >
            <div
              text-gray-500
              class={
                vnode.state.showPassword
                  ? "i-fa7-solid:eye-slash"
                  : "i-fa7-solid:eye"
              }
              text="xl"
            />
          </button>
        )}
      </label>
    );
  },
};
