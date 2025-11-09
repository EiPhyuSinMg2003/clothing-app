"use client";
import { Overlay } from "@gluestack-ui/core/overlay/creator";
import { cssInterop } from "nativewind";
import React from "react";

cssInterop(Overlay, { className: "style" });

const PortalProvider = React.forwardRef<
  React.ComponentRef<typeof Overlay>,
  React.ComponentProps<typeof Overlay>
>(function Portal({ ...props }, ref) {
  return <Overlay {...props} ref={ref} />;
});

PortalProvider.displayName = "Portal";

export { PortalProvider };
