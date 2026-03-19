import * as React from "react";

import { Button, type ButtonProps } from "@/shared/ui/button";

type IconButtonProps = Omit<ButtonProps, "size">;

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>((props, ref) => (
  <Button ref={ref} size="icon" variant="ghost" {...props} />
));

IconButton.displayName = "IconButton";