export var Select = {
  view(vnode) {
    const { options, ...rest } = vnode.attrs;
    return (
      <>
        <select {...rest}>
          {options.map(({ label, value }) => (
            <option value={value}>{label}</option>
          ))}
        </select>
      </>
    );
  },
};
