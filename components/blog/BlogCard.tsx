import { IconArrowRight, IconCalendar } from "@tabler/icons-react";
import { format } from "date-fns";
import Link from "next/link";

type Props = {
  id: string;
  thumbnailurl?: string;
  name: string;
  description: string;
  keywords?: string[];
  date?: string;
};

const BlogCard = ({ id, name, description, date }: Props) => {
  const formattedDate = date ? format(new Date(date), "MMMM d, yyyy") : null;

  return (
    <article className="group py-4" data-preview-id={id}>
      <Link
        href={`/blogs/${id}`}
        className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
      >
        <div className="min-w-0 flex-1 space-y-1">
          <h3 className="text-lg font-semibold leading-tight text-foreground transition-colors group-hover:text-foreground/80">
            {name}
          </h3>
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {description}
          </p>
          {formattedDate && (
            <time
              dateTime={date}
              className="hidden items-center gap-1.5 pt-0.5 text-xs text-muted-foreground sm:inline-flex"
            >
              <IconCalendar className="size-3.5" />
              <span>{formattedDate}</span>
            </time>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 sm:contents">
          {formattedDate && (
            <time
              dateTime={date}
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground sm:hidden"
            >
              <IconCalendar className="size-3.5" />
              <span>{formattedDate}</span>
            </time>
          )}
          <span className="inline-flex shrink-0 items-center gap-1.5 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
            <span>Read more</span>
            <IconArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </article>
  );
};

export default BlogCard;
