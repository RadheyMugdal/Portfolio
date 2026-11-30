import { IconLoader2 } from "@tabler/icons-react";

const Loader = () => {
  return (
    <div className="flex min-h-[50vh] w-full items-center justify-center text-muted-foreground">
      <IconLoader2 className="size-5 animate-spin" />
    </div>
  );
};

export default Loader;
