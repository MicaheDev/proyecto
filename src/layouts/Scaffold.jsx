import { Header } from "@/components/shared/Header.jsx";

export var Scaffold = {
  view(vnode) {
    return (
      <flex font-sans flex-col w-full h-svh overflow-hidden>
        <Header />
        <main w-full h-full flex-1 overflow-y-auto max-w-2xl mx-auto p-4>{vnode.children}</main>
      </flex>
    );
  },
};
