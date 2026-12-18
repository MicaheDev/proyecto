import m from "mithril";
import { pb } from "@/services/pb.js";

export function requireAuth(Component) {
  return {
    onmatch(args, requestedPath, routePath) {
      if (!pb.authStore.isValid) {
        m.route.set("/login", null, { replace: true });
        return null;
      }
      return Component;
    },
  };
}

export function requireAuthRole(role, Component) {
  return {
    onmatch() {
      if (!pb.authStore.isValid) {
        m.route.set("/login", null, { replace: true });
        return null;
      }
      if (pb.authStore.record?.role !== role) {
        m.route.set("/", null, { replace: true });
        return null;
      }
      return Component;
    },
  };
}
