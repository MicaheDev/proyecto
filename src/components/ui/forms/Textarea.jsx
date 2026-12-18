export const Textarea = {
  view(vnode) {
    const { id, type, ...rest } = vnode.attrs;
    return (
      <label flex w-min flex-col gap-2 for={id}>
        <span font-bold>{vnode.children}</span>
        <textarea
          p="2"
          h-36
          border="4 rounded-xl slate-300 focus:sky-500"
          outline-none
          focus:outline-none
          font-bold
          placeholder:font-bold
          resize-none
          {...rest}
        ></textarea>
      </label>
    );
  },
};
