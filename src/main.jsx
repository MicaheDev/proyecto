import { Button } from "@/components/ui/Button.jsx";
import { requireAuth } from "@/guards";
import { Scaffold } from "@/layouts/Scaffold.jsx";
import { Home } from "@/views/learn/Home.jsx";
import { Login } from "@/views/auth/Login.jsx";

import '@unocss/reset/tailwind.css'
import "virtual:uno.css";


const root = document.body;

function withLayout(Layout, View){
  return {
    view(vnode) {
      return (
        <Layout {...vnode.attrs}>
          <View {...vnode.attrs}>{vnode.children}</View>
        </Layout>
      )
    }
  }
}

m.route(root, "/", {
  "/": requireAuth(withLayout(Scaffold, Home)),
  "/login": withLayout(Scaffold, Login)
});
