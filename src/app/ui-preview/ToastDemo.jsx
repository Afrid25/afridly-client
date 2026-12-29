"use client";

import { Button } from "@/components/base/buttons/button";
import { Toaster, toast } from "@/components/base/toast/toast";

export function ToastDemo() {
  return (
    <>
      <Button variant="secondary" onClick={() => toast.success("Example: saved")}>
        Success toast
      </Button>
      <Button variant="secondary" onClick={() => toast.error("Example: not saved")}>
        Error toast
      </Button>
      <Button variant="secondary" onClick={() => toast.info("Example: for your information")}>
        Info toast
      </Button>
      <Toaster />
    </>
  );
}
